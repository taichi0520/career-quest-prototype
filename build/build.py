"""app.html（ソース）から ../index.html（公開用・単一ファイル）を作る。
使い方:  cd build && npm install && python3 build.py
"""
import re, subprocess, pathlib
here = pathlib.Path(__file__).parent
subprocess.run("node_modules/.bin/tailwindcss -c tw-app.config.js -i in.css -o out-app.css --minify", shell=True, check=True, cwd=here, capture_output=True)
css = (here/'out-app.css').read_text(encoding='utf-8')
s = (here/'app.html').read_text(encoding='utf-8')
pat = re.compile(r'<script src="https://cdn\.tailwindcss\.com"></script>\s*<script>\s*tailwind\.config.*?</script>', re.S)
assert pat.search(s), 'Tailwind CDN ブロックが見つかりません'
s = pat.sub(lambda m: '<style>' + css + '</style>', s, count=1)
(here.parent/'index.html').write_text(s, encoding='utf-8')
print('index.html を更新しました:', len(s), 'bytes')
