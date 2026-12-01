#!/usr/bin/env python3
"""MVP bot de reduceri „reale” pentru Telegram (specificație: research/apps/2026-12-01-mvp-telegram-reduceri-emag.md).

Sursa de prețuri e agnostică: un CSV cu instantanee (feed Profitshare exportat sau listă curată manual):
    product_id,name,url,affiliate_url,price,ts
Rulare:
    python3 bot.py ingest snapshots.csv          # adaugă instantanee în istoric (SQLite)
    python3 bot.py scan [--dry-run]              # detectează reducerile reale și le postează
Variabile de mediu pentru postare reală: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID (ex. @canalul_meu).
Doar biblioteca standard Python.
"""
import csv, json, os, sqlite3, statistics, sys, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone

DB = os.environ.get("DEALS_DB", "prices.sqlite")
MIN_DROP = float(os.environ.get("MIN_DROP", "0.10"))   # scădere minimă față de mediana pe 30 de zile
MIN_HISTORY_DAYS = int(os.environ.get("MIN_HISTORY_DAYS", "30"))
SPARK = "▁▂▃▄▅▆▇█"


def db():
    c = sqlite3.connect(DB)
    c.execute("CREATE TABLE IF NOT EXISTS product(id TEXT PRIMARY KEY, name TEXT, url TEXT, aff TEXT)")
    c.execute("CREATE TABLE IF NOT EXISTS price(id TEXT, ts TEXT, price REAL, PRIMARY KEY(id, ts))")
    c.execute("CREATE TABLE IF NOT EXISTS posted(id TEXT, price REAL, ts TEXT)")
    return c


def ingest(path):
    c = db(); n = 0
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            c.execute("INSERT OR REPLACE INTO product VALUES(?,?,?,?)", (r["product_id"], r["name"], r["url"], r.get("affiliate_url") or r["url"]))
            c.execute("INSERT OR IGNORE INTO price VALUES(?,?,?)", (r["product_id"], r["ts"], float(r["price"])))
            n += 1
    c.commit(); print(f"ingest: {n} rânduri")


def verdict(history, now):
    """history: listă (ts, price) sortată. Întoarce dict cu verdictul sau None dacă nu e destul istoric."""
    if not history: return None
    first = datetime.fromisoformat(history[0][0])
    if (now - first).days < MIN_HISTORY_DAYS: return None
    cur = history[-1][1]
    def window(days): return [p for t, p in history[:-1] if datetime.fromisoformat(t) >= now - timedelta(days=days)]
    w30, w90, wall = window(30), window(90), [p for _, p in history[:-1]]
    if not w30: return None
    med30 = statistics.median(w30)
    min90 = min(w90) if w90 else min(wall)
    drop = (med30 - cur) / med30
    real = cur <= min90 and drop >= MIN_DROP
    return {"current": cur, "median30": med30, "min30": min(w30), "min90": min90, "minAll": min(wall + [cur]), "drop": drop, "real": real}


def sparkline(prices):
    lo, hi = min(prices), max(prices)
    if hi == lo: return SPARK[3] * len(prices)
    return "".join(SPARK[int((p - lo) / (hi - lo) * (len(SPARK) - 1))] for p in prices)


def message(name, aff, v, prices):
    return (f"✅ Reducere REALĂ: {name}\n"
            f"Acum: {v['current']:.0f} lei (−{v['drop']*100:.0f}% față de mediana pe 30 de zile: {v['median30']:.0f} lei)\n"
            f"Minimul anterior în 90 de zile: {v['min90']:.0f} lei\n"
            f"Istoric: {sparkline(prices[-30:])}\n"
            f"{aff}\n#publicitate · link afiliat")


def post(text, dry):
    token, chat = os.environ.get("TELEGRAM_BOT_TOKEN"), os.environ.get("TELEGRAM_CHAT_ID")
    if dry or not token or not chat:
        print("--- DRY RUN ---\n" + text + "\n"); return
    data = urllib.parse.urlencode({"chat_id": chat, "text": text, "disable_web_page_preview": "false"}).encode()
    urllib.request.urlopen(f"https://api.telegram.org/bot{token}/sendMessage", data=data, timeout=30).read()


def scan(dry, now=None):
    c = db(); now = now or datetime.now(timezone.utc).replace(tzinfo=None)
    found = 0
    for pid, name, aff in c.execute("SELECT id, name, aff FROM product").fetchall():
        hist = c.execute("SELECT ts, price FROM price WHERE id=? ORDER BY ts", (pid,)).fetchall()
        v = verdict(hist, now)
        if not v: continue
        if v["real"]:
            last = c.execute("SELECT price FROM posted WHERE id=? ORDER BY ts DESC LIMIT 1", (pid,)).fetchone()
            if last and last[0] <= v["current"]: continue  # deja postat la acest preț sau mai mic
            post(message(name, aff, v, [p for _, p in hist]), dry)
            c.execute("INSERT INTO posted VALUES(?,?,?)", (pid, v["current"], now.isoformat()))
            found += 1
        else:
            print(f"✖ {name}: {v['current']:.0f} lei, NU e reducere reală (min 90 de zile {v['min90']:.0f}, scădere {v['drop']*100:.0f}%)")
    c.commit(); print(f"scan: {found} reduceri reale postate")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "ingest": ingest(sys.argv[2])
    elif cmd == "scan": scan("--dry-run" in sys.argv)
    else: print(__doc__)
