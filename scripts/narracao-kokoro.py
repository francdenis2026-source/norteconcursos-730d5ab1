"""Recebe as partes (JSON) na entrada e grava um MP3 por parte. Chamado por gerar-narracao.mjs."""
import json
import os
import subprocess
import sys

import numpy as np
from kokoro_onnx import Kokoro

home, voice, out = sys.argv[1:4]
engine = Kokoro(f"{home}/model.onnx", f"{home}/voices.bin")
parts = json.load(sys.stdin)
for number, part in enumerate(parts, 1):
    pieces = []
    # Um parágrafo por vez, com respiro entre eles.
    for line in part["text"].split("\n"):
        audio, rate = engine.create(line, voice=voice, lang="pt-br", speed=1.0)
        pieces += [np.asarray(audio, dtype=np.float32), np.zeros(int(rate * 0.35), dtype=np.float32)]
    temp, final = f"{out}/{part['key']}.tmp", f"{out}/{part['key']}.mp3"
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-",
         "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-b:a", "20k", "-f", "mp3", temp],
        input=np.concatenate(pieces).tobytes(), check=True)
    os.replace(temp, final)
    print(f"{number}/{len(parts)} {part['aula']}: {part['parte']}", flush=True)
