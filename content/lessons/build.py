"""Turn validated lesson JSON (content/lessons/json/*.json) into typed content files in the app.
Usage: python3 -I content/lessons/build.py
Only lessons that pass validate_lesson.py are written; the index lists them in curriculum order."""
import json, subprocess, sys, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
DEST = os.path.join(HERE, "..", "..", "src", "lib", "lessons", "content")
cur = json.load(open(f"{HERE}/curriculum.json"))
written, skipped = [], []
for c in cur:
    src = f"{HERE}/json/{c['slug']}.json"
    if not os.path.exists(src): skipped.append((c["slug"], "not written yet")); continue
    r = subprocess.run([sys.executable, "-I", f"{HERE}/validate.py", src], capture_output=True, text=True)
    if r.returncode != 0: skipped.append((c["slug"], "invalid: " + r.stdout.strip().splitlines()[0])); continue
    lesson = json.load(open(src))
    ident = re.sub(r"[^a-zA-Z0-9]", "_", c["slug"])
    body = json.dumps(lesson, ensure_ascii=False, indent=2)
    open(f"{DEST}/{c['slug']}.ts", "w").write(
        f'// Lesson "{lesson["title"]}" ({lesson["level"]}). Generated from validated lesson data; edit with care.\n'
        f'import type {{ Lesson }} from "../types";\n\nexport const {ident}: Lesson = {body};\n')
    written.append((c["slug"], ident))
idx = ['// Generated list of lesson content files, in curriculum order. Each lesson lives in its own file.',
       'import type { Lesson } from "../types";']
idx += [f'import {{ {ident} }} from "./{slug}";' for slug, ident in written]
idx += ["", "export const LESSON_LIST: Lesson[] = [" + ", ".join(i for _, i in written) + "];", ""]
open(f"{DEST}/index.ts", "w").write("\n".join(idx))
print("written:", [s for s, _ in written]); print("skipped:", skipped)
