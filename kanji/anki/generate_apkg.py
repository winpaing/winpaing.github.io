#!/usr/bin/env python3
"""Generate .apkg files for the N2 Kanji app from kanji.js DECKS data.

Usage:
  pip install genanki
  python3 generate_apkg.py [path/to/kanji.js] [output_dir]

Defaults: ../kanji.js and this folder. Produces n2-kanji-day{N}.apkg per
deck plus n2-kanji-all.apkg. When a new Day deck is added to DECKS in
kanji.js, re-run this, then re-embed base64 into anki-data.js (see README).
GUIDs are stable (deck+word+reading) so re-import updates, not duplicates.
"""
import hashlib, html, json, os, re, sys
import genanki

MODEL_ID = 1607392319  # fixed forever
def stable_id(s):
    return int(hashlib.md5(s.encode()).hexdigest()[:8], 16) % (1 << 30) + (1 << 30)

model = genanki.Model(
    MODEL_ID, "N2 Kanji (Win Paing)",
    fields=[{"name": "Front"}, {"name": "Back"}],
    templates=[{
        "name": "Card 1",
        "qfmt": '<div style="font-size:56px;text-align:center">{{Front}}</div>',
        "afmt": '{{FrontSide}}<hr id="answer"><div style="font-size:28px;text-align:center">{{Back}}</div>',
    }],
    css=".card{font-family:sans-serif;line-height:1.6}",
)

def load_decks(path):
    src = open(path, encoding="utf-8").read()
    m = re.search(r"var DECKS=(\{.*?\});\n", src, re.S)
    return json.loads(m.group(1))

def make_deck(name, cards_with_deck):
    deck = genanki.Deck(stable_id("deck:" + name), name)
    for deck_name, c in cards_with_deck:
        back = "<b>%s</b><br>%s" % (html.escape(c["r"]), html.escape(c["m"]))
        if c.get("e"):
            back += "<br>" + html.escape(c["e"])
        note = genanki.Note(
            model=model,
            fields=[html.escape(c["w"]), back],
            tags=["N2::" + deck_name.replace(" ", "")],
            guid=genanki.guid_for(deck_name, c["w"], c["r"]),
        )
        deck.add_note(note)
    return deck

def main():
    here = os.path.dirname(os.path.abspath(__file__))
    kanji_js = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, "..", "kanji.js")
    out = sys.argv[2] if len(sys.argv) > 2 else here
    decks = load_decks(kanji_js)
    names = sorted(decks, key=lambda n: int(re.sub(r"\D", "", n) or 0))
    os.makedirs(out, exist_ok=True)
    all_cards = []
    for name in names:
        num = re.sub(r"\D", "", name)
        cards = [(name, c) for c in decks[name]]
        all_cards += cards
        fn = os.path.join(out, "n2-kanji-day%s.apkg" % num)
        genanki.Package(make_deck("N2 Kanji::Day %s" % num, cards)).write_to_file(fn)
        print(fn, len(cards))
    fn = os.path.join(out, "n2-kanji-all.apkg")
    genanki.Package(make_deck("N2 Kanji::All", all_cards)).write_to_file(fn)
    print(fn, len(all_cards))

if __name__ == "__main__":
    main()
