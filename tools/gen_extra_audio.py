#!/usr/bin/env python3
"""Generate lightweight native neural MP3 clips for starter decks (ja/zh/es/fr) & Korean casual forms."""
import asyncio
import json
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
EXTRA_DIR = ROOT / "audio" / "extra"
CONCURRENCY = 8

VOICE_MAP = {
    "ja": "ja-JP-NanamiNeural",
    "zh-Hans": "zh-CN-XiaoxiaoNeural",
    "es": "es-ES-ElviraNeural",
    "fr": "fr-FR-DeniseNeural",
    "ko": "ko-KR-SunHiNeural",
}


def load_items():
    node_script = (
        "const vm=require('vm'),fs=require('fs');"
        "const w={};"
        "vm.runInNewContext(fs.readFileSync('js/curriculum.js','utf8'),{window:w});"
        "vm.runInNewContext(fs.readFileSync('js/decks.js','utf8'),{window:w});"
        "const out=[];"
        "w.SseukCurriculum.CARDS.forEach(c=>{"
        "  const cas=w.SseukCurriculum.getCasualForm(c);"
        "  if(cas&&cas.ko) out.push({key:'cas-'+c.id,lang:'ko',text:cas.ko});"
        "});"
        "Object.keys(w.SseukDecks.STARTER_DECKS).forEach(lid=>{"
        "  const d=w.SseukDecks.STARTER_DECKS[lid];"
        "  d.cards.forEach(c=>out.push({key:c.id,lang:lid,text:c.front}));"
        "});"
        "console.log(JSON.stringify(out));"
    )
    res = subprocess.run(["node", "-e", node_script], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


async def synth_one(sem, item):
    key = item["key"]
    voice = VOICE_MAP.get(item["lang"], "ko-KR-SunHiNeural")
    text = str(item["text"]).replace("/", ", ").replace("(e)", "").strip()
    out_path = EXTRA_DIR / f"{key}.mp3"
    if out_path.exists() and out_path.stat().st_size > 500:
        return key, False
    async with sem:
        comm = edge_tts.Communicate(text, voice, rate="-4%")
        await comm.save(str(out_path))
        return key, True


async def main():
    EXTRA_DIR.mkdir(parents=True, exist_ok=True)
    items = load_items()
    sem = asyncio.Semaphore(CONCURRENCY)
    results = await asyncio.gather(*[synth_one(sem, it) for it in items])
    created = sum(1 for _, is_new in results if is_new)
    print(f"Extra audio ready: {len(items)} total clips ({created} newly synthesized)")


if __name__ == "__main__":
    asyncio.run(main())
