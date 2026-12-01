"""Generate the Bahasa Melayu voice-over clips (vo/<slug>_<k>.mp3) from voiceover.js.

Uses Microsoft Edge neural TTS via the `edge-tts` package (pip install edge-tts).
Voice: ms-MY-YasminNeural (Malaysian female). Re-run after editing voiceover.js.
"""
import asyncio, json, os, subprocess, sys
import edge_tts

VOICE, RATE = 'ms-MY-YasminNeural', '+4%'
ROOT = os.path.dirname(os.path.abspath(__file__))
vo = json.loads(subprocess.check_output(['node', '-e', f"process.stdout.write(JSON.stringify(require({json.dumps(os.path.join(ROOT, 'voiceover.js'))})))"]))
os.makedirs(os.path.join(ROOT, 'vo'), exist_ok=True)

async def one(slug, k, text, proxy):
    raw = os.path.join(ROOT, 'vo', f'{slug}_{k}.raw.mp3')
    out = os.path.join(ROOT, 'vo', f'{slug}_{k}.mp3')
    await edge_tts.Communicate(text, VOICE, rate=RATE, proxy=proxy).save(raw)
    # trim leading/trailing silence so scene timing stays tight
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', raw, '-af',
                    'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse',
                    '-c:a', 'libmp3lame', '-q:a', '2', out], check=True)
    os.remove(raw)
    print('ok', slug, k)

async def main():
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    only = sys.argv[1:]
    for slug, lines in vo.items():
        if only and not any(slug.startswith(o.zfill(2)) for o in only):
            continue
        for k, text in enumerate(lines):
            for attempt in range(3):
                try:
                    await one(slug, k, text, proxy); break
                except Exception as e:
                    print('retry', slug, k, e); await asyncio.sleep(2 * (attempt + 1))

asyncio.run(main())
