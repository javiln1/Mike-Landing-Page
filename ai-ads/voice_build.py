#!/usr/bin/env python3
"""Build a full ad voiceover in Mike's cloned voice with controlled pauses.

Each segment is generated separately (MiniMax speech-2.8-hd, cloned voice),
its internal pauses are tightened, then segments are joined with set gaps.
  voice_build.py <out_dir> <take_name> [speed] [--reuse] [--segments file.json]
(file.json = [["text", gap_after, max_pause?], ...]; default = Ad 1 below.
 max_pause squeezes the pauses inside that line, for lines that must run on in one breath)
Segments come from SEGMENTS below (text, gap_after_seconds).
"""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import fal

VOICE = "Voice0e36c0e41793649005"
SEGMENTS = [
    ("If you're in a nine-to-five sales job, here's five reasons to go remote.", 0.25),
    ("My student Zane made the switch, and went from making fifteen hundred dollars a month in his old sales job to making nine thousand.", 0.30),
    ("First, you can work from anywhere. Second, you set your own hours. Third, you get paid for what you close, not for looking busy. Fourth, you're not fighting three people for the same week off in August.", 0.25),
    ("And the fifth one, the big one, is placement.", 0.35),
    ("If you already know how to sell, you don't need another course. You just need to get in front of the right companies.", 0.25),
    ("So if you're coachable, I'll place you with companies I already work with, and if a role doesn't work out, I'll put you in the next one.", 0.30),
    ("Click the link below to get trained and placed in a remote sales job in the next forty-five days.", 0.0),
]

def sh(*a): subprocess.run(a, check=True, capture_output=True)

# Pause trimming. Soft word starts (f, s, th) sit near -45dB, so the threshold
# must be low or they get eaten. Pauses >=0.3s shrink to 0.2s; edges keep 60ms.
TRIM = ("silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.06:"
        "stop_periods=-1:stop_duration=0.3:stop_silence=0.2:stop_threshold=-55dB,"
        "areverse,silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.06,areverse,"
        "afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse")

def tighten(raw, tight, pause=None):
    """Trim edges and long pauses. pause = max gap (s) inside a line that must run on in one breath:
    every gap quieter than -45 dB and longer than that is cut down to exactly `pause`, from its middle."""
    sh("ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", TRIM, "-ar", "44100", "-ac", "1", str(tight))
    if pause is None:
        return tight
    import re
    log = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(tight), "-af", f"silencedetect=n=-45dB:d={pause + 0.02:.2f}",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    gaps = [(float(a), float(b)) for a, b in zip(re.findall(r"silence_start: ([\d.]+)", log), re.findall(r"silence_end: ([\d.]+)", log))]
    if not gaps:
        return tight
    keep, t = [], 0.0
    for a, b in gaps:
        keep.append((t, a + pause / 2)); t = b - pause / 2
    keep.append((t, None))
    parts = "".join(f"[0:a]atrim=start={x:.4f}{f':end={y:.4f}' if y else ''},asetpts=PTS-STARTPTS[p{i}];" for i, (x, y) in enumerate(keep))
    fc = parts + "".join(f"[p{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1[o]"
    tmp = tight.with_suffix(".tmp.wav")
    sh("ffmpeg", "-v", "error", "-y", "-i", str(tight), "-filter_complex", fc, "-map", "[o]", str(tmp))
    tmp.replace(tight)
    return tight

def make(i, text, speed, d, take, pause=None):
    raw = d / f"{take}-seg{i}-raw.mp3"
    if raw.exists() and REUSE:
        return tighten(raw, d / f"{take}-seg{i}.wav", pause)
    res = fal.run("fal-ai/minimax/speech-2.8-hd", {"text": text, "output_format": "url", "language_boost": "English",
                  "voice_setting": {"voice_id": VOICE, "speed": speed}})
    import urllib.request; urllib.request.urlretrieve(res["audio"]["url"], raw)
    return tighten(raw, d / f"{take}-seg{i}.wav", pause)

if "--segments" in sys.argv:
    _i = sys.argv.index("--segments")
    SEGMENTS = [tuple(x) for x in json.load(open(sys.argv[_i + 1]))]
    del sys.argv[_i:_i + 2]
REUSE = "--reuse" in sys.argv
OUT_SUFFIX = "-v2" if REUSE else ""  # re-trim saved raw segments instead of regenerating
if __name__ == "__main__":
    sys.argv = [a for a in sys.argv if a != "--reuse"]
    d, take = Path(sys.argv[1]), sys.argv[2]
    speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.15
    d.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(7) as ex:
        segs = list(ex.map(lambda a: make(a[0], a[1][0], speed, d, take, a[1][2] if len(a[1]) > 2 else None), enumerate(SEGMENTS)))
    lst = d / f"{take}-list.txt"; parts = []
    for i, (seg, (_, gap, *_)) in enumerate(zip(segs, SEGMENTS)):
        parts.append(f"file '{seg}'")
        if gap:
            g = d / f"gap{int(gap*100)}.wav"
            if not g.exists():
                sh("ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(gap), str(g))
            parts.append(f"file '{g}'")
    lst.write_text("\n".join(parts) + "\n")
    out = d / f"{take}{OUT_SUFFIX}.mp3"
    sh("ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-b:a", "192k", str(out))
    print(out)
