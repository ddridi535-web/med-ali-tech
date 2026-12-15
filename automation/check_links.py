#!/usr/bin/env python3
"""التحقق من وجود الروابط والملفات المحلية داخل موقع Med Ali Tech."""
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
HTML_PATTERN = re.compile(r'href=["\'](/[^"\'#?]+)["\']')

def check_local_links():
    errors = []
    html_files = []
    for dirpath, _, filenames in os.walk(ROOT):
        if ".git" in dirpath:
            continue
        for f in filenames:
            if f.endswith(".html"):
                html_files.append(os.path.join(dirpath, f))

    for html_file in html_files:
        with open(html_file, "r", encoding="utf-8") as fh:
            content = fh.read()
        for link in HTML_PATTERN.findall(content):
            target_rel = link.lstrip("/")
            target_path = os.path.join(ROOT, target_rel)
            if os.path.isdir(target_path):
                target_path = os.path.join(target_path, "index.html")
            if not os.path.exists(target_path):
                rel_html = os.path.relpath(html_file, ROOT)
                errors.append(f"رابط مكسور في {rel_html}: {link}")

    if errors:
        for e in errors:
            print("[ERR]", e)
        sys.exit(1)
    print(f"[OK] تم فحص {len(html_files)} ملف HTML بدون روابط محلية مكسورة.")

if __name__ == "__main__":
    check_local_links()
