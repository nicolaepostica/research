"""Test cu date sintetice: o reducere reală, o „reducere” falsă (preț umflat înainte de Black Friday), un produs cu istoric prea scurt."""
import csv, os, subprocess, sys, tempfile
from datetime import datetime, timedelta, timezone

here = os.path.dirname(os.path.abspath(__file__))
tmp = tempfile.mkdtemp()
now = datetime.now(timezone.utc).replace(tzinfo=None, microsecond=0)
rows = []
def series(pid, name, prices, start_days_ago):
    for i, p in enumerate(prices):
        ts = (now - timedelta(days=start_days_ago - i)).isoformat()
        rows.append({"product_id": pid, "name": name, "url": f"https://example.ro/{pid}", "affiliate_url": f"https://aff.example/{pid}", "price": p, "ts": ts})

# 1) reală: stabil ~1000 lei 100 de zile, apoi 799
series("p1", "Aspirator robot X", [1000 + (i % 5) * 10 for i in range(100)] + [799], 100)
# 2) falsă: 900 lei, umflat la 1200 cu 2 săptămâni înainte, apoi „redus” la 950
series("p2", "Televizor Y", [900] * 80 + [1200] * 14 + [950], 94)
# 3) istoric prea scurt
series("p3", "Căști Z", [300] * 10 + [200], 10)

csv_path = os.path.join(tmp, "snap.csv")
with open(csv_path, "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
env = dict(os.environ, DEALS_DB=os.path.join(tmp, "t.sqlite"))
env.pop("TELEGRAM_BOT_TOKEN", None)
run = lambda *a: subprocess.run([sys.executable, os.path.join(here, "bot.py"), *a], env=env, capture_output=True, text=True, check=True).stdout
print(run("ingest", csv_path))
out = run("scan", "--dry-run"); print(out)
assert "Reducere REALĂ: Aspirator robot X" in out
assert "Televizor Y: 950 lei, NU e reducere reală" in out
assert "Căști Z" not in out
out2 = run("scan", "--dry-run")
assert "scan: 0 reduceri reale postate" in out2, "nu trebuie să reposteze același preț"
print("TOATE TESTELE AU TRECUT")
