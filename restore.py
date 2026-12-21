"""Restaura uma cópia em diretório novo, sem sobrescrever o servidor."""

from pathlib import Path
import sys, sqlite3, shutil
from settings import DATA, CIPHER


def restore(source, target):
    target.mkdir(parents=True, exist_ok=False)
    db = target / "plantao.sqlite"
    with source.open("rb") as stream, db.open("xb") as out:
        for index, part in enumerate(stream):
            chunk = CIPHER.decrypt(part.strip())
            if index == 0:
                marker = chunk[:16]
            if chunk[:24] != marker + index.to_bytes(8):
                raise ValueError("Sequência inválida")
            chunk = chunk[24:]
            if not chunk:
                if stream.read():
                    raise ValueError("Conteúdo adicional após o fim do backup")
                break
            out.write(chunk)
        else:
            raise ValueError("Cópia incompleta")
    con = sqlite3.connect(db)
    try:
        if con.execute("PRAGMA integrity_check").fetchall() != [("ok",)]:
            raise ValueError("Base inconsistente")
        con.execute("DELETE FROM django_session")
        con.commit()
    finally:
        con.close()
    for key in ["vault.dpapi", "session.dpapi"]:
        shutil.copy2(DATA / key, target / key)


if __name__ == "__main__":
    restore(Path(sys.argv[1]), Path(sys.argv[2]))
    print("Base recuperada em", sys.argv[2])
