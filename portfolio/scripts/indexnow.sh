#!/usr/bin/env bash
# Signale à IndexNow (Bing, Yandex, Seznam, Naver...) toutes les adresses du plan du site en ligne.
# La clé est le nom du fichier static/<clé>.txt, servi à la racine : c'est elle qui prouve que le site
# est à nous. Elle est publique par nature (le protocole l'exige), ce n'est pas un secret.
set -euo pipefail
here=$(cd "$(dirname "$0")/.." && pwd)
key_file=$(find "$here/static" -maxdepth 1 -regextype posix-extended -regex '.*/[0-9a-f]{32}\.txt' | head -1)
[ -n "$key_file" ] || { echo "clé IndexNow introuvable dans static/" >&2; exit 1; }
key=$(basename "$key_file" .txt)
site=https://www.winnza.eu
urls=$(curl -fsS "$site/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed 's#</\?loc>##g')
[ -n "$urls" ] || { echo "plan du site vide" >&2; exit 1; }
body=$(python3 -c 'import json,sys; print(json.dumps({"host":"www.winnza.eu","key":sys.argv[1],"keyLocation":sys.argv[2],"urlList":sys.argv[3].split()}))' "$key" "$site/$key.txt" "$urls")
code=$(curl -sS -o /dev/stderr -w '%{http_code}' -X POST https://api.indexnow.org/indexnow -H 'Content-Type: application/json; charset=utf-8' -d "$body")
echo "IndexNow : HTTP $code, $(echo "$urls" | wc -l) adresses"
case "$code" in 200|202) ;; *) exit 1 ;; esac
