#!/usr/bin/env python3
"""Optional helper to warm stock photo cache endpoints locally."""

from __future__ import annotations

import argparse
import json
import urllib.parse
import urllib.request


def main() -> None:
    parser = argparse.ArgumentParser(description="Warm /api/stock cache with given queries.")
    parser.add_argument("--base-url", default="http://localhost:3000", help="App base URL")
    parser.add_argument("queries", nargs="+", help="Stock search queries")
    args = parser.parse_args()

    for query in args.queries:
        encoded = urllib.parse.urlencode({"q": query, "perPage": 6})
        url = f"{args.base_url}/api/stock?{encoded}"
        with urllib.request.urlopen(url) as response:  # nosec B310: local development helper
            payload = json.loads(response.read().decode("utf-8"))
            print(f"{query}: {len(payload.get('photos', []))} photos")


if __name__ == "__main__":
    main()
