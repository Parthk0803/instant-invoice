"""
GeM ke chalu (ongoing) tender laata hai aur tender/tenders.json bana deta hai.
Tareeka: GeM ka apna JSON API (all-bids-data) — pehle page khol ke cookie/token,
phir wahi request jo GeM ki website khud bhejti hai.

GitHub Actions isko har 6 ghante chalata hai (.github/workflows/gem-tenders.yml).
Haath se chalana ho:  python tender/fetch_gem.py
"""
import json, os, re, sys, time
from datetime import datetime, timezone, timedelta
import requests

BASE = os.environ.get("GEM_BASE", "https://bidplus.gem.gov.in")
MAX_PAGES = int(os.environ.get("GEM_PAGES", "300"))      # 1 page = 10 tender
DELAY = float(os.environ.get("GEM_DELAY", "0.8"))        # GeM par load na pade
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tenders.json")
IST = timezone(timedelta(hours=5, minutes=30))

CATS = {
    "it": "Computer & IT", "furn": "Furniture", "stat": "Stationery & Printing", "sec": "Security",
    "hk": "Safai / Housekeeping", "civil": "Construction / Civil", "med": "Medical", "veh": "Gaadi / Vehicle",
    "elec": "Electrical", "cctv": "CCTV", "solar": "Solar", "uni": "Uniform / Kapda", "cat": "Catering / Khana",
    "man": "Manpower", "other": "Anya",
}
WORDS = {
    "cctv": "cctv camera surveillance",
    "solar": "solar",
    "it": "computer laptop desktop printer networking lan server software cpu monitor scanner ups toner",
    "furn": "furniture chair table almirah bench desk cupboard sofa",
    "stat": "stationery printing paper register pen envelope",
    "sec": "security guard",
    "hk": "housekeeping cleaning sanitation sweeping",
    "civil": "civil construction building road painting repair cement",
    "med": "medical hospital surgical medicine drug oxygen syringe",
    "veh": "vehicle hiring taxi car bus transport",
    "elec": "electrical cable light led wiring transformer",
    "uni": "uniform textile cloth bedsheet blanket",
    "cat": "catering food canteen",
    "man": "manpower outsourcing data entry",
}
STATES = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat",
          "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh",
          "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
          "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
          "West Bengal", "Chandigarh", "Puducherry", "Andaman and Nicobar", "Lakshadweep", "Dadra and Nagar Haveli and Daman and Diu"]


def first(d, *keys):
    """GeM har field ko list mein bhejta hai: ["value"]. Pehli mili hui value lo."""
    for k in keys:
        v = d.get(k)
        if isinstance(v, list):
            v = v[0] if v else None
        if v not in (None, ""):
            return v
    return None


def guess_cat(title):
    t = title.lower()
    for c, ws in WORDS.items():
        if any(re.search(r"(^|[^a-z])" + re.escape(w), t) for w in ws.split()):
            return c
    return "other"


def guess_state(*texts):
    t = " ".join(x for x in texts if x).lower()
    for s in STATES:
        if s.lower() in t:
            return s
    return ""


def parse_date(s):
    if not s:
        return None
    s = str(s).strip()
    for fmt in ("%Y-%m-%dT%H:%M:%SZ", "%Y-%m-%dT%H:%M:%S", "%Y-%m-%d %H:%M:%S", "%d-%m-%Y %H:%M:%S", "%d-%m-%Y %I:%M %p", "%Y-%m-%d"):
        try:
            # GeM "...Z" wala time bhi asal mein India ka time hota hai (website par wahi dikhta hai)
            return datetime.strptime(s, fmt).replace(tzinfo=IST)
        except ValueError:
            pass
    return None


def session():
    s = requests.Session()
    s.headers.update({
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        "Accept-Language": "en-IN,en;q=0.9",
    })
    r = s.get(BASE + "/all-bids", timeout=60)
    r.raise_for_status()
    token = s.cookies.get("csrf_gem_cookie")
    if not token:
        m = re.search(r'name=["\']csrf_bd_gem_nk["\'][^>]*value=["\']([^"\']+)', r.text) or \
            re.search(r'csrf_bd_gem_nk["\']?\s*[:=]\s*["\']([^"\']+)', r.text)
        token = m.group(1) if m else None
    if not token:
        sys.exit("STOP: GeM ka token nahi mila (shayad GeM ne request rok di). Purani tenders.json waisi hi rakhi hai.")
    return s, token


def fetch_page(s, token, page):
    payload = {
        "page": page,
        "param": {"searchBid": "", "searchType": "fullText"},
        "filter": {"bidStatusType": "ongoing_bids", "byType": "all", "highBidValue": "",
                   "byEndDate": {"from": "", "to": ""}, "sort": "Bid-Start-Date-Latest"},
    }
    r = s.post(BASE + "/all-bids-data", data={"payload": json.dumps(payload), "csrf_bd_gem_nk": token},
               headers={"X-Requested-With": "XMLHttpRequest", "Referer": BASE + "/all-bids"}, timeout=60)
    r.raise_for_status()
    try:
        j = r.json()
    except ValueError:
        raise RuntimeError("GeM ne JSON nahi bheja")
    resp = j.get("response", {})
    resp = resp.get("response", resp)
    return resp.get("docs", []) or [], int(resp.get("numFound") or 0)


def to_tender(d, now):
    num = first(d, "b_bid_number", "bid_number")
    bid_id = first(d, "b_id", "id")
    end = parse_date(first(d, "final_end_date_sort", "b_end_date"))
    if not num or not end or end <= now:
        return None
    title = str(first(d, "b_category_name", "bd_category_name", "b_items_name") or num)
    title = re.sub(r"\s+", " ", title).strip()
    mins = first(d, "ba_official_details_minName")
    dept = first(d, "ba_official_details_deptName")
    org = first(d, "ba_official_details_orgName", "b_org_name")
    office = ", ".join(x for x in (dept, mins) if x) or org or "GeM Buyer"
    start = parse_date(first(d, "final_start_date_sort", "b_start_date"))
    t = {
        "id": num,
        "title": title[:220],
        "cat": guess_cat(title),
        "dept": office,
        "state": guess_state(first(d, "ba_official_details_state", "b_state"), org, dept, mins),
        "qty": str(first(d, "b_total_quantity", "b_quantity") or "-"),
        "end": end.astimezone(IST).isoformat(),
        "url": f"{BASE}/showbidDocument/{bid_id}" if bid_id else f"{BASE}/all-bids",
    }
    if start:
        t["start"] = start.astimezone(IST).isoformat()
    return t


def main():
    now = datetime.now(IST)
    s, token = session()
    out, seen = [], set()
    for page in range(1, MAX_PAGES + 1):
        try:
            docs, total = fetch_page(s, token, page)
        except Exception as e:
            print(f"page {page}: {e}")
            if page == 1:
                sys.exit("STOP: GeM se data nahi aaya. Purani tenders.json waisi hi rakhi hai.")
            break
        if not docs:
            break
        for d in docs:
            t = to_tender(d, now)
            if t and t["id"] not in seen:
                seen.add(t["id"]); out.append(t)
        print(f"page {page}: {len(out)} tender (GeM par kul {total})")
        time.sleep(DELAY)
    if not out:
        sys.exit("STOP: ek bhi tender nahi mila. Purani tenders.json waisi hi rakhi hai.")
    data = {"demo": False, "updated": now.isoformat(timespec="minutes"), "cats": CATS,
            "states": STATES, "tenders": out}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    print(f"DONE: {len(out)} tender -> {OUT}")


if __name__ == "__main__":
    main()
