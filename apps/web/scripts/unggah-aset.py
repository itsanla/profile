"""Unggah ilustrasi ke R2 (bucket blog, awalan site/) dan catat kuncinya di lib/aset.json.

Pemakaian dari apps/web:
  itsvibes cred run --use=cloudflare_akses_dewa -- python3 scripts/unggah-aset.py hero=/path/hero.webp [nama2=berkas2 ...]

Token Cloudflare dibatasi ke IPv4 Bima, jadi koneksi dipaksa lewat IPv4.
"""
import hashlib, json, os, socket, sys, urllib.request

_g = socket.getaddrinfo
socket.getaddrinfo = lambda h, p, f=0, *a, **k: _g(h, p, socket.AF_INET, *a, **k)

TOKEN = os.environ["CLOUDFLARE_AKSES_DEWA_TOKEN"]
API = "https://api.cloudflare.com/client/v4"
DAFTAR = os.path.join(os.path.dirname(__file__), "..", "lib", "aset.json")


def cf(method, path, data=None, ctype=None):
    headers = {"Authorization": "Bearer " + TOKEN}
    if ctype:
        headers["Content-Type"] = ctype
    req = urllib.request.Request(API + path, data=data, method=method, headers=headers)
    return json.load(urllib.request.urlopen(req, timeout=60))


acc = cf("GET", "/zones?name=harpanda.com")["result"][0]["account"]["id"]
daftar = json.load(open(DAFTAR))
for arg in sys.argv[1:]:
    nama, berkas = arg.split("=", 1)
    isi = open(berkas, "rb").read()
    kunci = f"site/{nama}.{hashlib.sha256(isi).hexdigest()[:8]}.webp"
    r = cf("PUT", f"/accounts/{acc}/r2/buckets/blog/objects/{kunci}", isi, "image/webp")
    if not r.get("success"):
        sys.exit(f"gagal {nama}: {r.get('errors')}")
    daftar[nama] = kunci
    print(nama, "->", kunci)
json.dump(daftar, open(DAFTAR, "w"), indent=2, sort_keys=True)
open(DAFTAR, "a").write("\n")
