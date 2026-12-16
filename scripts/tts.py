# 語音檔產生：ja / en 用 edge-tts → 單聲道 24kHz 32kbps MP3；id 用 Pocket TTS Indonesian（4 個音色輪流，見 scripts/id-voice-map.json）。
# 用法：node scripts/manifest.mjs && python3 scripts/tts.py [--id-force]
#   已存在（>1000 bytes）的檔案會跳過，所以只會補新檔；--id-force 或環境變數 TTS_ID_FORCE=1 會重新產生全部 id 檔。
#   只想處理某語言：TTS_LANGS=ja,en 或 TTS_LANGS=id。
#   id 需要 Pocket TTS 環境（pocket_tts + torch + scipy），預設 python：/workspace/id-tts-samples/pt-venv/bin/python，可用 POCKET_PYTHON 指定；
#   平行 worker 數 PT_WORKERS（預設 3）。id 檔為 48kbps。
import asyncio, json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS = os.path.join(ROOT, "scripts")
items = json.load(open(os.path.join(SCRIPTS, "audio-manifest.json")))
LANGS = set(os.environ.get("TTS_LANGS", "ja,en,id").split(","))
ID_FORCE = "--id-force" in sys.argv or os.environ.get("TTS_ID_FORCE") == "1"
sem = asyncio.Semaphore(8); failed = []
def missing(out): return ID_FORCE or not (os.path.exists(out) and os.path.getsize(out) > 1000)
async def one(it):
    import edge_tts
    out = os.path.join(ROOT, "public", "audio", it["file"]); os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and os.path.getsize(out) > 1000: return
    tmp = out + ".raw.mp3"
    async with sem:
        for a in range(5):
            try:
                await edge_tts.Communicate(it["text"], it["voice"], rate="-5%").save(tmp)
                if os.path.getsize(tmp) > 1000: break
            except Exception: await asyncio.sleep(2 + 3 * a)
        else: failed.append(it["file"]); return
    p = await asyncio.create_subprocess_exec("ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-ar", "24000", "-b:a", "32k", out); await p.wait(); os.remove(tmp)
    if os.path.getsize(out) < 1000: failed.append(it["file"])
async def edge():
    todo = [i for i in items if not i["file"].startswith("id/") and i["file"].split("/")[0] in LANGS]
    await asyncio.gather(*(one(i) for i in todo)); print("edge-tts items", len(todo), "failed", failed)
def pocket_id():
    subprocess.run(["node", os.path.join(SCRIPTS, "id-voice-map.mjs")], cwd=ROOT, check=True)
    ids = [i for i in items if i["file"].startswith("id/")]
    todo = [i for i in ids if missing(os.path.join(ROOT, "public", "audio", i["file"]))]
    print("pocket-tts id items", len(ids), "to generate", len(todo))
    if not todo: return
    py = os.environ.get("POCKET_PYTHON", "/workspace/id-tts-samples/pt-venv/bin/python")
    if not os.path.exists(py): py = sys.executable
    env = dict(os.environ, PT_VOICES=os.path.join(SCRIPTS, "voices"))
    if ID_FORCE: env["PT_FORCE"] = "1"
    n = int(os.environ.get("PT_WORKERS", "3"))
    stage = os.path.join(ROOT, "public", "audio")  # jobs 的 out 含 id/ 前綴
    procs = [subprocess.Popen([py, os.path.join(SCRIPTS, "pt_id_tts.py"), str(k), str(n), stage], cwd=SCRIPTS, env=env) for k in range(n)]
    rc = [p.wait() for p in procs]
    bad = [i["file"] for i in ids if not (os.path.exists(os.path.join(ROOT, "public", "audio", i["file"])) and os.path.getsize(os.path.join(ROOT, "public", "audio", i["file"])) > 1000)]
    print("pocket-tts worker rc", rc, "missing/empty", bad)
    if any(rc) or bad: failed.extend(bad or ["pocket-tts worker failed"])
if LANGS & {"ja", "en"}: asyncio.run(edge())
if "id" in LANGS: pocket_id()
sys.exit(1 if failed else 0)
