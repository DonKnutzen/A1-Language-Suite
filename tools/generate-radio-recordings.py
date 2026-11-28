"""Generate checked-in MP3s from public, authored texts; no TTS service is used at playback.

Requires edge-tts 7.3.1. First run build-radio-recordings.cjs with a temporary JSON
output path, then pass that path and a temporary chunk-cache directory here.

Phone numbers are dictated: they are spoken more slowly with a pause after each digit group,
so learners can write the number down. The authored text (and so the recording signature) stays the same.
"""
import asyncio
import hashlib
import json
import os
import re
from pathlib import Path
import sys
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
VOICES = {'fr': {'female': 'fr-FR-DeniseNeural', 'male': 'fr-FR-HenriNeural'},
          'de': {'female': 'de-DE-KatjaNeural', 'male': 'de-DE-ConradNeural'},
          'en': {'female': 'en-GB-SoniaNeural', 'male': 'en-GB-RyanNeural'}}

PHONE_RATE = '-35%'
# German/French digits (030 21 34 56, 06 45 12 78 90) and French number words starting with "zéro".
PHONE = re.compile(r'\b0\d{1,4}(?: \d{2,4}){2,4}\b|\b[Zz]éro [^.?!]+')
# Separators that make the voice pause after each group. German reads "45." as an ordinal, so it uses "…".
GROUP_BREAK = {'de': ' … ', 'fr': '. ', 'en': '. '}


def segments(text, lang='fr'):
    """Split a turn into (text, rate) pieces: a phone number is one slower piece with a dictation
    pause after every digit group."""
    out, last = [], 0
    for match in PHONE.finditer(text):
        before = text[last:match.start()].strip()
        if before:
            out.append((before, None))
        number = match.group(0)
        groups = [g.strip() for g in (number.split(',') if ',' in number else number.split())]
        # Area codes are dictated digit by digit: 0228 → 0 2 2 8.
        groups = [' '.join(g) if re.fullmatch(r'0\d+', g) else g for g in groups]
        out.append((GROUP_BREAK.get(lang[:2], '. ').join(groups) + '.', PHONE_RATE))
        last = match.end()
        if text[last:last+1] in ('.', '!', '?'):
            last += 1
    rest = text[last:].strip()
    if rest or not out:
        out.append((rest or text, None))
    return out


async def main():
    jobs = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
    cache = Path(sys.argv[2]); cache.mkdir(parents=True, exist_ok=True)
    semaphore = asyncio.Semaphore(6)
    locks = {}
    completed = 0
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')

    async def generate(job):
        nonlocal completed
        target = ROOT / 'shared/audio/radio' / job['file']
        if target.exists() and target.stat().st_size > 1000:
            completed += 1
            return
        chunks = []
        for turn in job['turns']:
            voice = VOICES[job['lang'][:2]][turn.get('gender', 'female')]
            # Speak dialogue text only; A/B are visual speaker labels.
            pieces = segments(turn['text'], job['lang']) if PHONE.search(turn['text']) else [(turn['text'], None)]
            for text, rate in pieces:
                chunks.append(await speak(text, voice, rate))
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(b''.join(chunks))
        completed += 1
        if completed % 8 == 0 or completed == len(jobs):
            print(json.dumps({'completed': completed, 'total': len(jobs)}), flush=True)

    async def speak(text, voice, rate):
        key = voice+'|'+text if rate is None else voice+'|'+rate+'|'+text
        chunk = cache / (hashlib.sha256(key.encode()).hexdigest()+'.mp3')
        async with locks.setdefault(str(chunk), asyncio.Lock()):
            if not chunk.exists():
                async with semaphore:
                    for attempt in range(4):
                        try:
                            temp = chunk.with_suffix('.part')
                            options = {'proxy': proxy} if proxy else {}
                            if rate:
                                options['rate'] = rate
                            await edge_tts.Communicate(text, voice, **options).save(str(temp))
                            if temp.stat().st_size < 1000:
                                raise RuntimeError('Empty audio')
                            temp.replace(chunk)
                            break
                        except Exception:
                            if attempt == 3:
                                raise
                            await asyncio.sleep(2*(attempt+1))
        return chunk.read_bytes()

    await asyncio.gather(*(generate(job) for job in jobs))

asyncio.run(main())
