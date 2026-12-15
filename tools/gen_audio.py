#!/usr/bin/env python3
"""Generate lightweight native Korean MP3 clips (ko-KR-SunHiNeural) for Sseuk cards."""
import asyncio
import json
import os
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "audio"
VOICE = "ko-KR-SunHiNeural"
CONCURRENCY = 8


def load_cards():
    node_script = (
        "const vm=require('vm'),fs=require('fs');"
        "const w={};"
        "vm.runInNewContext(fs.readFileSync('js/curriculum.js','utf8'),{window:w});"
        "const out=w.SseukCurriculum.CARDS.map(c=>({id:c.id,text:w.SseukCurriculum.getSpeakText(c)}));"
        "console.log(JSON.stringify(out));"
    )
    res = subprocess.run(["node", "-e", node_script], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


async def synth_one(sem, item):
    cid = item["id"]
    text = item["text"].replace("/", ", ").replace("(", " ").replace(")", " ").strip()
    out_path = AUDIO_DIR / f"{cid}.mp3"
    if out_path.exists() and out_path.stat().st_size > 500:
        return cid, False
    async with sem:
        comm = edge_tts.Communicate(text, VOICE, rate="-4%")
        await comm.save(str(out_path))
        return cid, True


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    cards = load_cards()
    sem = asyncio.Semaphore(CONCURRENCY)
    tasks = [synth_one(sem, item) for item in cards]
    results = await asyncio.gather(*tasks)
    created = sum(1 for _, is_new in results if is_new)
    manifest = {item["id"]: f"./audio/{item['id']}.mp3" for item in cards}
    (AUDIO_DIR / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Audio ready: {len(cards)} total clips ({created} newly synthesized)")


if __name__ == "__main__":
    asyncio.run(main())
