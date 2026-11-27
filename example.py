import json
import os
import sys

import requests

HOST = "eu-vat-and-lei-validator.p.rapidapi.com"
KEY = os.environ.get("RAPIDAPI_KEY")
if not KEY:
    sys.exit("Set RAPIDAPI_KEY first (see README).")

HEADERS = {"x-rapidapi-host": HOST, "x-rapidapi-key": KEY}
BASE = f"https://{HOST}"


def get(path, **params):
    r = requests.get(BASE + path, headers=HEADERS, params=params, timeout=30)
    r.raise_for_status()
    return r.json()


def post(path, body):
    r = requests.post(BASE + path, headers=HEADERS, json=body, timeout=30)
    r.raise_for_status()
    return r.json()


if __name__ == "__main__":
    print("--- VAT ---")
    print(json.dumps(get("/vat/validate", number="FR40303265045"), indent=2)[:1200])

    print("--- LEI ---")
    print(json.dumps(get("/lei/validate", lei="HWUPKR0MPOU8FGXBT394"), indent=2)[:1200])

    print("--- LEI search ---")
    print(json.dumps(get("/lei/search", q="siemens", limit=3, country="DE"), indent=2)[:1200])

    print("--- VAT batch ---")
    print(json.dumps(post("/vat/batch", {"numbers": ["FR40303265045", "IT00743110157"]}), indent=2)[:1200])
