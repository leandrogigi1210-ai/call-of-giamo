#!/bin/bash
# Zet een nieuwe versie online: bash publiceer.sh 2.4 ../APK/CallOfGiamo.apk [../APK/CallOfGiamo.ipa] -- "Wat er nieuw is" "Nog iets"
set -e; cd "$(dirname "$0")"; v=$1; shift; f=(); while [ $# -gt 0 ] && [ "$1" != "--" ]; do f+=("$1"); shift; done; [ "$1" = "--" ] && shift
u=$(git remote get-url origin); t=$(mktemp -d); mkdir -p "$t/delen" "$t/.github/workflows"; cp .github/workflows/uitgave.yml "$t/.github/workflows/"; echo "v$v" > "$t/tag"
for x in "${f[@]}"; do n=$(basename "$x"); mkdir "$t/delen/$n"; split -b 45m "$x" "$t/delen/$n/part."; (cd "$(dirname "$x")"; md5sum "$n" | sed 's/ \*/  /') >> "$t/md5"; done
(cd "$t"; git init -q -b upload; git config user.name giamo; git config user.email bot@users.noreply.github.com; git config core.autocrlf false; git config core.compression 0; git config http.postBuffer 157286400; git add -A; git commit -qm "v$v"; git push -qf "$u" upload); rm -rf "$t"
[ -n "$ALLEEN" ] && exit 0
python - "$v" "${f[@]}" -- "$@" <<'P'
import json,sys,os,datetime
v,*r=sys.argv[1:]; i=r.index('--'); f,p=r[:i],r[i+1:]; d=json.load(open('versies.json',encoding='utf-8')); u='https://github.com/leandrogigi1210-ai/call-of-giamo/releases/latest/download/'
for x in f:
    n=os.path.basename(x); d['iphone' if n.endswith('.ipa') else 'android']={'url':u+n,'versie':v,'grootte':f'{round(os.path.getsize(x)/1e6)} MB'}
if p: d['updates']=[{'versie':v,'datum':datetime.date.today().isoformat(),'punten':p}]+[q for q in d['updates'] if q['versie']!=v]
json.dump(d,open('versies.json','w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=2)
P
git add -A; git commit -qm "Versie $v" || true; git push -q
