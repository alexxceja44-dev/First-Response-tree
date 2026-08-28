#!/usr/bin/env python3
"""Point the site at a real web address.

Run this once, after the domain is bought and added to Netlify:

    python3 set-domain.py firstresponsetree.com

It rewrites the handful of places that have to name the domain in full:
the canonical link, the Facebook/text-message preview tags, the structured
data Google reads, robots.txt and sitemap.xml. Everything else on the site
uses relative paths and works on any address without changes.

Safe to run again if the domain ever changes -- it finds whatever address is
currently set and replaces that.
"""
import re
import sys
from pathlib import Path

FILES = ['index.html', 'robots.txt', 'sitemap.xml']
HERE = Path(__file__).resolve().parent


def normalise(raw):
    """'HTTP://WWW.Example.com/' -> 'https://example.com'"""
    d = raw.strip().strip('<>').rstrip('/')
    d = re.sub(r'^[a-zA-Z]+://', '', d)
    d = d.split('/')[0].strip().lower()
    if d.startswith('www.'):
        d = d[4:]
    if not re.fullmatch(r'[a-z0-9-]+(\.[a-z0-9-]+)+', d):
        sys.exit(f'"{raw}" does not look like a domain. Expected something '
                 'like firstresponsetree.com')
    return 'https://' + d


def current_base(html):
    m = re.search(r'<link rel="canonical" href="(https://[^/"]+)', html)
    if not m:
        sys.exit('Could not find the canonical link in index.html. Has this '
                 'file been edited by hand?')
    return m.group(1)


def main():
    new = normalise(sys.argv[1] if len(sys.argv) > 1
                    else input('Domain (e.g. firstresponsetree.com): '))

    index = HERE / 'index.html'
    if not index.exists():
        sys.exit(f'Run this from the website folder -- no index.html in {HERE}')
    old = current_base(index.read_text(encoding='utf-8'))

    if old == new:
        print(f'Already set to {new} -- nothing to do.')
        return

    total = 0
    for name in FILES:
        p = HERE / name
        if not p.exists():
            print(f'  skipped {name} (not found)')
            continue
        text = p.read_text(encoding='utf-8')
        text, n = text.replace(old, new), text.count(old)
        if n:
            p.write_text(text, encoding='utf-8')
            total += n
        print(f'  {name}: {n} replaced')

    print(f'\n{old}  ->  {new}   ({total} places)')
    print('\nNow re-upload the folder to Netlify so the change goes live.')


if __name__ == '__main__':
    main()
