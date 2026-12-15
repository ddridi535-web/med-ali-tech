#!/usr/bin/env python3
"""سكربت نظيف للتحقق من استجابة الموقع الرسمي."""
import urllib.request

URL = "https://med-ali-tech.cv"

def check_site(url: str) -> None:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "MedAliTechHealthCheck/1.0"})
        with urllib.request.urlopen(req, timeout=10) as resp:
            print(f"[OK] {url} -> HTTP {resp.status}")
    except Exception as e:
        print(f"[ERR] {url} -> {e}")

if __name__ == "__main__":
    check_site(URL)
