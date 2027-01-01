# Busca y descarga audios CC0 de Openverse (gratis, sin clave) y apunta su origen en creditos.json.
# Uso: python3 openverse.py "card flip" carta-real [max_seg]
import json, os, sys, urllib.request, urllib.parse, urllib.error
q, name = sys.argv[1], sys.argv[2]; maxd = float(sys.argv[3]) if len(sys.argv) > 3 else 4
d = os.path.dirname(os.path.abspath(__file__)); kit = os.path.join(d, 'kit'); os.makedirs(kit, exist_ok=True)
url = 'https://api.openverse.org/v1/audio/?' + urllib.parse.urlencode({'q': q, 'license': 'cc0', 'page_size': 20})
import time
for k in range(5):
    try:
        res = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'luminanima-video-tools'})))['results']; break
    except urllib.error.HTTPError as e:
        if e.code != 429 or k == 4: raise
        time.sleep(20 * (k + 1))
res = [r for r in res if r.get('duration') and r['duration'] <= maxd * 1000]
for r in res[:5]: print(f"{r['duration']/1000:5.1f}s  {r['title']}  ({r['creator']}, {r['license']})")
if not res: sys.exit('nada CC0 tan corto')
r = res[0]; ext = r.get('filetype') or 'mp3'; out = os.path.join(kit, f'{name}.{ext}')
urllib.request.urlretrieve(r['url'], out)
cf = os.path.join(d, 'creditos.json'); c = json.load(open(cf)) if os.path.exists(cf) else {}
c[os.path.basename(out)] = {'titulo': r['title'], 'autor': r['creator'], 'licencia': 'CC0', 'fuente': r['foreign_landing_url']}
json.dump(c, open(cf, 'w'), ensure_ascii=False, indent=1); print('->', out)
