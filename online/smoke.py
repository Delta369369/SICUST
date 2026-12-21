import json, time, io, threading, os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from PIL import Image
import pymupdf
from pathlib import Path

os.chdir(Path(__file__).resolve().parents[2] / "web")
server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever, daemon=True).start()
rows = []
user = {
    "id": "00000000-0000-4000-8000-000000000001",
    "email": "demo@example.invalid",
    "app_metadata": {},
    "user_metadata": {},
    "aud": "authenticated",
}
from datetime import datetime, timezone, timedelta

now = datetime.now(timezone.utc).isoformat()


def mock(route):
    global img
    r = route.request
    path = r.url.split(".co/")[1]
    h = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": r.headers.get(
            "access-control-request-headers", "*"
        ),
        "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    }
    if r.method == "OPTIONS":
        return route.fulfill(status=200, headers=h)
    if (
        "token?" in path
        and "auth/" in path
        and r.post_data_json.get("password") == "incorreta"
    ):
        return route.fulfill(status=400, json={"message": "invalid"}, headers=h)
    if "token?" in path and "auth/" in path:
        out = {
            "access_token": "a.b.c",
            "refresh_token": "mock",
            "expires_in": 3600,
            "user": user,
            "token_type": "bearer",
        }
    elif "auth/" in path and "logout" in path:
        return route.fulfill(status=204, headers=h)
    elif "rpc/" in path:
        out = {"ok": True, "now": now}
    elif "storage/" in path:
        if r.method == "POST":
            img = r.post_data_buffer
            img = img[img.index(b"\xff\xd8") :]
            out = {"Key": "mock"}
        else:
            return route.fulfill(body=img, content_type="image/jpeg", headers=h)
    elif r.method == "POST":
        x = r.post_data_json
        x.update(id=len(rows) + 1, created=now, actor=user["id"])
        x["stay"] = x["stay"] or 1
        rows.append(x)
        out = x
    elif "token=" in path:
        out = []
    elif "order=id.desc" in path:
        out = rows[-1:]
    else:
        out = rows
    route.fulfill(json=out, headers=h)


with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    t = b.new_page(viewport=dict(width=390, height=840))
    t.set_default_timeout(3500)
    errors = []
    t.on("pageerror", lambda e: errors.append(str(e)))
    t.on("console", lambda m: print(m.text[:180]) if m.type == "error" else None)
    t.route("https://*.supabase.co/**", mock)
    t.goto("http://127.0.0.1:" + str(server.server_port))
    t.wait_for_selector(".auth")
    assert not t.locator(".desktop").count()
    assert not t.locator(".tools-link").count()
    t.fill("[name=user]", user["email"])
    t.fill("[name=password]", "incorreta")
    t.click(".go")
    t.wait_for_selector(".auth .err")
    assert not t.locator(".desktop").count()
    t.fill("[name=password]", "dummy")
    t.click(".go")
    t.wait_for_selector(".empty")
    t.click("[data-cmd=entry]")
    for k in ["nome", "cela", "procedimento"]:
        t.fill("[name=" + k + "]", "TESTE")
    assert t.locator("[name=regime] option").all_text_contents() == [
        "FLAGRANTE",
        "MANDADO PRISÃO",
    ]
    assert t.locator("[name=regime]").evaluate("s=>s.selectedIndex") == -1
    assert t.get_by_label("Data/Hora do Recebimento").count() == 1
    t.select_option("[name=regime]", "FLAGRANTE")
    buf = io.BytesIO()
    Image.new("RGB", (150, 120), "blue").save(buf, "JPEG")
    photo = dict(name="x.jpg", mimeType="image/jpeg", buffer=buf.getvalue())
    t.set_input_files("[name=foto]", photo)
    t.click("dialog .go")
    t.wait_for_selector(".portrait img:visible")
    assert (
        t.locator(".portrait img").evaluate(
            "img=>img.decode().then(()=>img.naturalWidth)"
        )
        == 150
    )
    assert rows[0]["payload"]["regime"] == "FLAGRANTE"
    assert t.locator(".overview tbody tr").count() == 1
    assert (
        t.locator(
            ".overview button,.overview input,.overview a,.overview select"
        ).count()
        == 0
    )
    assert t.locator(".overview .indicator").inner_text() == "Regular"
    assert t.locator(".overview [data-label='Última refeição']").inner_text() == "—"
    for width in [320, 390, 720, 768, 1024, 1131, 1366, 1585, 1920]:
        t.set_viewport_size(dict(width=width, height=992))
        assert t.evaluate("document.body.scrollWidth<=innerWidth"), width
        assert t.locator(".overview").evaluate("s=>s.scrollWidth<=s.clientWidth"), width
    t.set_viewport_size(dict(width=1585, height=992))
    assert t.locator(".scale button").count() == 3
    t.click('[data-cmd="scope:bad"]')
    t.wait_for_selector(".empty")
    t.click('[data-cmd="clear"]')
    t.fill("[name=q]", "sem resultado")
    t.wait_for_selector(".empty")
    t.fill("[name=q]", "teste")
    expected = [
        "Café da manhã",
        "Almoço",
        "Jantar",
        "Água potável",
        "Kit de higiene",
        "Colchão",
        "Banho",
        "Higienização da cela",
        "Atendimento médico",
        "Audiência de custódia",
        "Solicitação SEJUS",
        "Intercorrência",
        "Relatório",
        "Transferência",
        "Saída",
    ]
    outcomes = ["Recebeu", "Recusou", "Vai pagar Fiança"]
    for i, kind in enumerate(expected):
        t.click('[data-cmd="detail:1"]')
        t.click('[data-cmd="choose:1"]')
        assert t.locator(".pair button").all_text_contents() == expected
        t.click(f'dialog [data-cmd="event:1:{i}"]')
        assert t.inner_text("#dialog-title") == kind
        assert t.get_by_label("Data/Hora do Recebimento").count() == 1
        assert t.locator("[name=resultado] option").all_text_contents() == outcomes
        assert t.locator("[name=resultado]").evaluate("s=>s.selectedIndex") == -1
        t.click("[data-cmd=close]")
    t.set_viewport_size(dict(width=390, height=840))
    t.click('[data-cmd="meal:1"]')
    t.click('[data-cmd="event:1:1"]')
    t.select_option("[name=resultado]", "Recebeu")
    t.set_input_files("[name=foto]", photo)
    t.click("dialog .go")
    t.wait_for_selector('.services:has-text("Almoço")')
    assert t.locator(".overview [data-label='Última refeição'] time").count() == 1
    t.click('[data-cmd="event:1:3"]')
    t.select_option("[name=resultado]", "Recebeu")
    t.fill("[name=quantidade]", "Disponível")
    t.click("dialog .go")
    t.wait_for_selector('.services:has-text("Água verificada")')
    for idx, value in [(13, "Recusou"), (14, "Vai pagar Fiança")]:
        t.click('[data-cmd="detail:1"]')
        t.click('[data-cmd="choose:1"]')
        t.click(f'dialog [data-cmd="event:1:{idx}"]')
        t.select_option("[name=resultado]", value)
        t.fill("[name=detalhes]", "Teste")
        t.click("dialog .go")
        t.wait_for_selector("dialog", state="hidden")
        assert rows[-1]["payload"]["resultado"] == value
        t.wait_for_selector(".card")
    t.click("#burger")
    t.click('[data-cmd="tab:11"]')
    t.click('[data-cmd="quick:2"]')
    t.wait_for_selector("#preview")
    t.click("[data-cmd=close]")
    t.click("#burger")
    t.click('[data-cmd="tab:4"]')
    with t.expect_download() as down:
        t.click("#content .go")
    doc = pymupdf.open(stream=down.value.path().read_bytes(), filetype="pdf")
    assert doc[0].get_images()
    assert "Vai pagar Fiança" in "".join(page.get_text() for page in doc)
    t.click("#burger")
    t.click("aside [data-cmd=logout]")
    t.wait_for_selector(".auth")
    assert not t.locator(".desktop").count()
    # Reference times, sorted by elapsed time. No production data is used.
    rows.clear()
    stamp = datetime.fromisoformat(now)
    for i, minutes in enumerate([135, 825, 1215, 1365, 1605], 1):
        rows.append(
            dict(
                id=i,
                stay=i,
                actor=user["id"],
                kind="Entrada",
                at=(stamp - timedelta(minutes=minutes)).isoformat(),
                created=now,
                payload=dict(
                    nome="Pessoa " + str(i), cela=str(i), regime="MANDADO PRISÃO"
                ),
            )
        )
    t.fill("[name=user]", user["email"])
    t.fill("[name=password]", "dummy")
    t.click(".go")
    t.wait_for_selector(".overview .urgent")
    assert t.locator(".overview .indicator").all_text_contents() == [
        "Excedido",
        "Urgente",
        "Atenção",
        "Regular",
        "Regular",
    ]
    assert t.locator('.overview td[data-label="Permanência"]').all_text_contents() == [
        "26h45",
        "22h45",
        "20h15",
        "13h45",
        "02h15",
    ]
    assert (
        t.locator(".card").evaluate_all(
            "cards=>new Set(cards.map(c=>getComputedStyle(c).backgroundColor)).size"
        )
        == 5
    )
    for width in [320, 390, 768, 1366]:
        t.set_viewport_size(dict(width=width, height=820))
        assert t.locator(".overview").evaluate("s=>s.scrollWidth<=s.clientWidth"), width
    # Include a portrait after admission and replace it from the active file.
    for event_id, container in [(6, ".card"), (7, "dialog")]:
        if event_id == 7:
            t.click('[data-cmd="detail:5"]')
        t.click(f'{container} [data-cmd="portrait:5"]')
        t.set_input_files("dialog [name=foto]", photo)
        t.wait_for_selector("dialog #preview[src]")
        t.click("dialog .go")
        t.wait_for_selector(f'.portrait img[data-image="{event_id}"]')
        assert rows[-1]["stay"] == 5 and rows[-1]["photo"]
    # Intercept only the destination. No real external visit in the automated test.
    central = "https://delta369369.github.io/central-ferramentas/"
    t.context.route(
        central,
        lambda route: route.fulfill(
            content_type="text/html", body="<title>Central</title>"
        ),
    )
    link = t.locator(".tools-link")
    assert link.count() == 1
    assert link.get_attribute("href") == central
    for width in (390, 1366):
        t.set_viewport_size(dict(width=width, height=810))
        link.scroll_into_view_if_needed()
        assert (
            link.locator("img").evaluate(
                "img => img.decode().then(() => img.naturalWidth)"
            )
            == 2048
        )
        area = link.bounding_box()
        details = t.locator("#content").bounding_box()
        assert area["y"] >= details["y"] + details["height"] - 1
        assert area["width"] <= min(width, 720)
        with t.expect_popup() as popup:
            link.click(position=dict(x=area["width"] * 0.75, y=area["height"] * 0.5))
        destination = popup.value
        destination.wait_for_url(central)
        assert destination.evaluate("window.opener===null && document.referrer===''")
        destination.close()
        assert t.locator(".card").count() == 5
    assert not errors, errors
    print("OK", len(rows), t.evaluate("document.body.scrollWidth"))
    doc.close()
    down.value.delete()
    t.close()
    b.close()
