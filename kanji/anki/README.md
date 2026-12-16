# Anki .apkg export

The app downloads real `.apkg` files (Anki > Import > choose the .apkg).
Binary files can't be pushed through the GitHub connector, so the .apkg
files are embedded base64 in `../anki-data.js` and decoded in the browser
on download (lazy-loaded only when an export button is tapped).

Files: `n2-kanji-day{N}.apkg` per deck + `n2-kanji-all.apkg`.
Deck names: `N2 Kanji::Day N` / `N2 Kanji::All`, tags `N2::DayN`.
Text only, no audio. GUIDs are stable, so re-importing updates notes
instead of duplicating them.

## Regenerate when Day 6+ is added

```bash
pip install genanki
python3 generate_apkg.py ../kanji.js ./out
python3 - <<'PY'
import base64, json, glob, re
files = {}
for f in glob.glob('out/n2-kanji-*.apkg'):
    key = re.search(r'n2-kanji-(\w+)\.apkg', f).group(1)
    files[key] = base64.b64encode(open(f, 'rb').read()).decode()
open('../anki-data.js', 'w').write(
    '/* Pre-generated .apkg files (base64). Regenerate: see anki/README.md */\n'
    'var ANKI_APKG=' + json.dumps(files) + ';\n')
PY
```

The export button maps the current deck name `Day N` to key `day{N}`
automatically; no UI change needed for new days.
