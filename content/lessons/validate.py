"""Validate one lesson JSON against the Sobremesa lesson format and methodology rules.
Usage: python3 -I content/lessons/validate.py content/lessons/json/<slug>.json"""
import json, sys, re
cur = {c["slug"]: c for c in json.load(open(__file__.rsplit("/", 1)[0] + "/curriculum.json"))}
L = json.load(open(sys.argv[1]))
E = []
def err(m): E.append(m)

TOP = {"slug","unit","title","english","level","kind","minutes","objective","canDo","prerequisites","newConcepts","connections","sections"}
if set(L) != TOP: err(f"top-level keys must be exactly {sorted(TOP)}; extra {set(L)-TOP}, missing {TOP-set(L)}")
b = cur.get(L.get("slug"))
if not b: err(f"unknown slug {L.get('slug')}")
else:
    for k, bk in (("unit","unit"),("level","level"),("kind","kind"),("title","title"),("english","english")):
        if L.get(k) != b[bk]: err(f"{k} must be {b[bk]!r}")
    if sorted(L.get("prerequisites", [])) != sorted(b["prereq"]): err(f"prerequisites must be {b['prereq']}")
if not isinstance(L.get("minutes"), int) or not 8 <= L["minutes"] <= 30: err("minutes 8-30")
if not (2 <= len(L.get("canDo", [])) <= 4): err("canDo needs 2-4 items")
if not (3 <= len(L.get("newConcepts", [])) <= 8): err("newConcepts needs 3-8 items")
for k in ("objective", "connections"):
    if not isinstance(L.get(k), str) or len(L[k]) < 20: err(f"{k} too short")

STAGES = ["presentacion","practica","juego","aplicacion","evaluacion"]
secs = L.get("sections", [])
if [s.get("stage") for s in secs] != STAGES: err(f"sections must be exactly these stages in order: {STAGES}")
CAP = {"reconocimiento","comprension","recuperacion","construccion","aplicacion","comunicacion"}
KEYS = {
 "explain": ({"type","title","body"}, {"examples","table","tip"}),
 "vocab": ({"type","title","items"}, {"intro"}),
 "dialogue": ({"type","title","context","lines"}, {"hideTranslation"}),
 "listen": ({"type","prompt","audio","options","answer","explanation"}, {"capacity"}),
 "choose": ({"type","prompt","options","answer","explanation"}, {"capacity","context"}),
 "build": ({"type","prompt","answer","explanation"}, {"capacity","distractors","alternatives"}),
 "fill": ({"type","prompt","sentence","answers","explanation"}, {"capacity","hint","translation"}),
 "order": ({"type","prompt","items","explanation"}, {"capacity"}),
 "match": ({"type","prompt","pairs","explanation"}, {"capacity"}),
 "fix": ({"type","prompt","sentence","answers","explanation"}, {"capacity","hint"}),
 "transform": ({"type","prompt","source","answers","explanation"}, {"capacity","hint"}),
 "speak": ({"type","prompt","text","say","tip"}, set()),
 "scenario": ({"type","title","setting","goal","turns"}, set()),
 "write": ({"type","prompt","situation","requirements","modelAnswers","minWords"}, set()),
}
PRESENT = {"explain","vocab","dialogue"}
GAMES = {"build","match","order","listen","scenario","fix","speak"}
PRODUCTIVE = {"fill","build","transform","fix","write","speak","scenario"}
total = 0; seen_text = {}; types_all = []
for s in secs:
    st = s.get("stage"); steps = s.get("steps", [])
    if set(s) != {"stage","title","steps"}: err(f"section {st}: keys must be stage,title,steps")
    if not steps: err(f"section {st} is empty")
    total += len(steps)
    tps = [x.get("type") for x in steps]; types_all += tps
    if st == "presentacion" and not (set(tps) <= PRESENT and 2 <= len(tps) <= 5): err("presentacion: 2-5 steps, only explain/vocab/dialogue")
    if st == "practica" and not (4 <= len(tps) <= 8): err("practica: 4-8 steps")
    if st == "practica" and tps.count("choose") > 2: err("practica: at most 2 choose steps")
    if st != "presentacion" and set(tps) & PRESENT and st != "aplicacion": err(f"{st}: presentation steps belong in presentacion")
    if st == "juego" and not (2 <= len(tps) <= 4 and set(tps) <= GAMES): err(f"juego: 2-4 steps, only game types {sorted(GAMES)}")
    if st == "aplicacion" and not ({"scenario","write","speak","build","transform"} & set(tps)): err("aplicacion: needs scenario/write (Pre-A1: speak/build)")
    if st == "evaluacion":
        if not 3 <= len(tps) <= 6: err("evaluacion: 3-6 steps")
        if tps.count("choose") > 1: err("evaluacion: at most one choose")
        if sum(t in PRODUCTIVE for t in tps) < 2: err("evaluacion: needs at least 2 productive steps (fill/build/transform/fix/write/speak)")
    for i, x in enumerate(steps):
        t = x.get("type"); p = f"{st}[{i}] {t}"
        if t not in KEYS: err(f"{p}: unknown type"); continue
        req, opt = KEYS[t]
        if req - set(x): err(f"{p}: missing {req - set(x)}")
        if set(x) - req - opt: err(f"{p}: extra keys {set(x) - req - opt}")
        if "capacity" in x and x["capacity"] not in CAP: err(f"{p}: bad capacity")
        if "explanation" in req and len(x.get("explanation", "")) < 15: err(f"{p}: explanation too short")
        if t in ("listen","choose"):
            o = x.get("options", [])
            if not 3 <= len(o) <= 4 or len(set(o)) != len(o): err(f"{p}: 3-4 distinct options")
            if not isinstance(x.get("answer"), int) or not 0 <= x["answer"] < len(o): err(f"{p}: answer index out of range")
        if t == "fill":
            if x.get("sentence", "").count("___") != 1: err(f"{p}: sentence needs exactly one ___")
            if not x.get("answers"): err(f"{p}: answers empty")
        if t in ("fix","transform") and not x.get("answers"): err(f"{p}: answers empty")
        if t == "fix" and any(a.strip().lower() == x.get("sentence","").strip().lower() for a in x.get("answers", [])): err(f"{p}: the wrong sentence is listed as an answer")
        if t == "build":
            n = len(x.get("answer","").split())
            if not 2 <= n <= 12: err(f"{p}: answer must be 2-12 words")
            for a in x.get("alternatives", []):
                if sorted(a.split()) != sorted(x["answer"].split()): err(f"{p}: alternative {a!r} must use the same tiles")
        if t == "order":
            it = x.get("items", [])
            if not 3 <= len(it) <= 7 or len(set(it)) != len(it): err(f"{p}: 3-7 distinct items")
        if t == "match":
            pr = x.get("pairs", [])
            if not 3 <= len(pr) <= 6: err(f"{p}: 3-6 pairs")
            if len({q.get('left') for q in pr}) != len(pr) or len({q.get('right') for q in pr}) != len(pr): err(f"{p}: lefts and rights must be unique")
            if any(set(q) != {"left","right"} for q in pr): err(f"{p}: pair keys left,right")
        if t == "scenario":
            tu = x.get("turns", [])
            if not 3 <= len(tu) <= 6: err(f"{p}: 3-6 turns")
            for j, u in enumerate(tu):
                if set(u) != {"speaker","line","lineEn","options"}: err(f"{p} turn {j}: keys speaker,line,lineEn,options")
                ops = u.get("options", [])
                if len(ops) != 3 or [o.get("verdict") for o in ops].count("best") != 1: err(f"{p} turn {j}: exactly 3 options, exactly one best")
                if any(set(o) != {"text","verdict","feedback"} or o.get("verdict") not in ("best","ok","wrong") for o in ops): err(f"{p} turn {j}: option keys/verdicts")
        if t == "write":
            if not 2 <= len(x.get("requirements", [])) <= 4: err(f"{p}: 2-4 requirements")
            if len(x.get("modelAnswers", [])) != 2: err(f"{p}: exactly 2 modelAnswers")
            if not isinstance(x.get("minWords"), int) or not 5 <= x["minWords"] <= 60: err(f"{p}: minWords 5-60")
        if t == "vocab":
            it = x.get("items", [])
            if not 4 <= len(it) <= 12: err(f"{p}: 4-12 items")
            for v in it:
                if not {"es","en"} <= set(v) or set(v) - {"es","en","say","note"}: err(f"{p}: vocab item keys")
                if not v.get("say"): err(f"{p}: vocab item {v.get('es')!r} needs say")
        if t == "dialogue":
            for ln in x.get("lines", []):
                if set(ln) != {"speaker","es","en"}: err(f"{p}: dialogue line keys speaker,es,en")
            if len(x.get("lines", [])) < 3: err(f"{p}: at least 3 lines")
        if t == "explain":
            if not 1 <= len(x.get("body", [])) <= 5: err(f"{p}: body 1-5 paragraphs")
            for ex in x.get("examples", []):
                if not {"es","en"} <= set(ex) or set(ex) - {"es","en","note"}: err(f"{p}: example keys")
            if "table" in x:
                tb = x["table"]
                if set(tb) != {"caption","headers","rows"} or len(tb["rows"]) > 6 or len(tb["headers"]) > 4 or any(len(r) != len(tb["headers"]) for r in tb["rows"]): err(f"{p}: table shape")
        for key in ("sentence","source","answer","audio","text"):
            v = x.get(key)
            if isinstance(v, str) and st == "evaluacion" and v in seen_text: err(f"{p}: evaluation reuses {v!r} from an earlier step")
            if isinstance(v, str) and st != "evaluacion": seen_text[v] = p
if not 14 <= total <= 26: err(f"lesson has {total} steps (want 14-26)")
if L.get("level") != "Pre-A1" and "write" not in types_all: err("A1 and above need a write step")
print("\n".join(E) if E else f"OK ({total} steps)")
sys.exit(1 if E else 0)
