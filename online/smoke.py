import json,time,io,threading,os
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from PIL import Image
import pymupdf
os.chdir('../../web')
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
rows=[]
user={'id':'00000000-0000-4000-8000-000000000001','email':'demo@example.invalid','app_metadata':{},'user_metadata':{},'aud':'authenticated'}
from datetime import datetime,timezone
now=datetime.now(timezone.utc).isoformat()
def mock(route):
 global img
 r=route.request
 path=r.url.split('.co/')[1]
 h={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS'}
 if r.method=='OPTIONS':return route.fulfill(status=200,headers=h)
 if 'token?' in path and 'auth/' in path: out={'access_token':'a.b.c','refresh_token':'mock','expires_in':3600,'user':user,'token_type':'bearer'}
 elif 'rpc/' in path:out={'ok':True,'now':now}
 elif 'storage/' in path:
  if r.method=='POST':img=r.post_data_buffer;img=img[img.index(b'\xff\xd8'):];out={'Key':'mock'}
  else:return route.fulfill(body=img,content_type='image/jpeg',headers=h)
 elif r.method=='POST':
  x=r.post_data_json;x.update(id=len(rows)+1,created=now,actor=user['id']);x['stay']=x['stay'] or 1
  rows.append(x);out=x
 elif 'token=' in path:out=[]
 elif 'order=id.desc' in path:out=rows[-1:]
 else:out=rows
 route.fulfill(json=out,headers=h)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=390,height=840))
 t.set_default_timeout(3500)
 t.on('pageerror',lambda e:print('JS',e))
 t.on('console',lambda m:print(m.text[:180]) if m.type=='error' else None)
 t.route('https://*.supabase.co/**',mock)
 t.goto('http://127.0.0.1:'+str(server.server_port))
 t.fill('[name=user]',user['email']);t.fill('[name=password]','dummy');t.click('.go')
 t.click('[data-cmd=entry]')
 for k in ['nome','cela','procedimento']:t.fill('[name='+k+']','TESTE')
 t.click('dialog .go')
 t.click('[data-cmd="choose:1"]')
 t.click('[data-cmd="event:1:1"]')
 buf=io.BytesIO();Image.new('RGB',(150,120),'blue').save(buf,'JPEG')
 t.set_input_files('[name=foto]',dict(name='x.jpg',mimeType='image/jpeg',buffer=buf.getvalue()))
 t.click('dialog .go')
 t.click('[data-cmd="quick:2"]')
 t.wait_for_selector('#preview')
 t.click('[data-cmd=close]')
 t.click('[data-cmd="tab:4"]')
 with t.expect_download() as down:t.click('#content .go');t.wait_for_timeout(350);print(t.locator('body').inner_text()[-180:])
 doc=pymupdf.open(stream=down.value.path().read_bytes(),filetype='pdf')
 assert doc[0].get_images()
 print('OK',len(rows),t.evaluate('document.body.scrollWidth'))
 doc.close();down.value.delete();t.close();b.close()

