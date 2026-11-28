#!/usr/bin/env python3
"""Tiny fal.ai helper (stdlib only). Key comes from ~/.rsa/fal.env (FAL_KEY=...).

  fal.py upload <file>                      -> prints CDN url
  fal.py run <endpoint> '<json input>' [out_prefix]
      runs through the queue, prints the JSON result, and downloads every
      media url in it to <out_prefix>-N.<ext> when out_prefix is given.
"""
import json, mimetypes, os, sys, time, urllib.request, urllib.error
from pathlib import Path


def key():
    k = os.environ.get("FAL_KEY")
    if not k:
        for line in Path.home().joinpath(".rsa/fal.env").read_text().splitlines():
            if line.startswith("FAL_KEY="):
                k = line.split("=", 1)[1].strip()
    return k


def req(method, url, body=None, headers=None, raw=False):
    h = {"Authorization": f"Key {key()}"}
    h.update(headers or {})
    data = None
    if body is not None:
        data = body if isinstance(body, bytes) else json.dumps(body).encode()
        h.setdefault("Content-Type", "application/json")
    r = urllib.request.Request(url, data=data, headers=h, method=method)
    try:
        with urllib.request.urlopen(r, timeout=600) as resp:
            out = resp.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code} {url}\n{e.read().decode()[:2000]}")
    return out if raw else json.loads(out or b"{}")


def upload(path):
    p = Path(path)
    ct = mimetypes.guess_type(p.name)[0] or "application/octet-stream"
    init = req("POST", "https://rest.alpha.fal.ai/storage/upload/initiate?storage_type=fal-cdn-v3",
               {"content_type": ct, "file_name": p.name})
    r = urllib.request.Request(init["upload_url"], data=p.read_bytes(), method="PUT",
                               headers={"Content-Type": ct})
    urllib.request.urlopen(r, timeout=600).read()
    return init["file_url"]


def media_urls(obj):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == "url" and isinstance(v, str) and v.startswith("http"):
                yield v
            else:
                yield from media_urls(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from media_urls(v)


def run(endpoint, inp, out_prefix=None):
    sub = req("POST", f"https://queue.fal.run/{endpoint}", inp)
    status_url, resp_url = sub["status_url"], sub["response_url"]
    t0 = time.time()
    while True:
        st = req("GET", status_url)
        if st.get("status") == "COMPLETED":
            break
        if time.time() - t0 > 5400:
            sys.exit(f"timeout; request {sub['request_id']}")
        time.sleep(4)
    res = req("GET", resp_url)
    if out_prefix: print(json.dumps(res, indent=1)[:3000])
    if out_prefix:
        for i, u in enumerate(media_urls(res)):
            ext = os.path.splitext(u.split("?")[0])[1] or ".bin"
            dest = f"{out_prefix}-{i}{ext}"
            urllib.request.urlretrieve(u, dest)
            print("saved", dest, f"({time.time() - t0:.0f}s)")
    return res


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "upload":
        print(upload(sys.argv[2]))
    elif cmd == "run":
        run(sys.argv[2], json.loads(sys.argv[3]), sys.argv[4] if len(sys.argv) > 4 else None)
