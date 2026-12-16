from pathlib import Path
import json,csv,xml.etree.ElementTree as ET
r=Path(__file__).resolve().parents[1]
for p in r.rglob('*.json'): json.loads(p.read_text(encoding='utf-8'))
for p in r.rglob('*.svg'): ET.parse(p)
products=json.loads((r/'data/products.json').read_text()); menu=json.loads((r/'data/menu.json').read_text()); cats=json.loads((r/'data/categories.json').read_text()); sources=json.loads((r/'research/sources.json').read_text())
ids=[p['id'] for p in products]; assert len(ids)==len(set(ids))==16; assert menu['productIds']==ids
assert all(p['categoryId'] in {c['id'] for c in cats} and p['sourceId'] in {s['id'] for s in sources} and p['dineInPriceEUR'] is None and p['priceEUR']>0 for p in products)
with (r/'data/menu.csv').open(encoding='utf-8') as f: rows=list(csv.DictReader(f)); assert [x['id'] for x in rows]==ids; assert all(float(x['wolt_price_eur'])==p['priceEUR'] for x,p in zip(rows,products))
with (r/'assets/asset-manifest.csv').open(encoding='utf-8') as f:
 for a in csv.DictReader(f):
  if a['path']: assert (r/a['path']).is_file() and (r/a['path']).stat().st_size==int(a['bytes'])
  else: assert a['verification_status'] in ['missing','not bundled']
for name in ['START_HERE.md','AGENTS.md','CODEX_MASTER_PROMPT.md','design/selected-concept.md','design/design-system.md','experience/signature-experience.md','experience/feasibility-prototype.md','development/acceptance-criteria.md','qa/qa-plan.md']: assert (r/name).is_file()
assert set(json.loads((r/'data/localization-en.json').read_text()))==set(json.loads((r/'data/localization-lv.json').read_text()))
print('PASS: JSON, SVG, 16 product IDs and categories, CSV parity, manifest file bytes, required paths, localization keys. No website or browser tests executed.')
