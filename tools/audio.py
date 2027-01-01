"""Build or verify LusoFlow's optional first-party pt-PT packs, from the repo root."""
import argparse
import base64
import re
from concurrent.futures import ProcessPoolExecutor
from hashlib import sha256
import json
from pathlib import Path
import struct
import subprocess

OUT = Path('audio/pt-pt-1')
MODEL = 'f90d87efaa88ba0d24018f7e74a0ea3feeddeb407bf46332322a3824e9451219'
CONFIG = '511b014b3baeeb7dabc0c96b35ebdc1a039e9436f6912ec94cd85e6a7a6a533e'


def phrases():
    source = Path('cours.js').read_text() + '\n' + "const window = {};\n" + Path('dialogues.js').read_text()
    source += """
    console.log(JSON.stringify([corpus.map(x=>x.pt), dialogues.flatMap(d=>
      [...d.lines,d.dictation,d.prompt].map(pair=>pair[0]))]))
    """
    groups = json.loads(subprocess.check_output(['node'], input=source.encode()))
    assert list(map(len, groups)) == [1450, 120]
    for prefix, texts in zip(('c', 'd'), groups):
        for i in range(0, len(texts), 25):
            yield OUT / f'{prefix}{i//25}.bin', texts[i:i+25]


def init_voice(path):
    import onnxruntime as ort
    from piper_tts import PiperVoice, PiperConfig, SynthesisConfig
    global voice, settings
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 1
    config = PiperConfig.from_dict(json.loads(Path(path + '.json').read_text()))
    session = ort.InferenceSession(path, opts, providers=['CPUExecutionProvider'])
    voice = PiperVoice(session, config)
    settings = SynthesisConfig(length_scale=1.07, volume=0.9)


def synthesize(text):
    samples = bytes(2 * 3307).join(chunk.audio_int16_bytes for chunk in voice.synthesize(text, settings))
    assert len(samples) > 8000, text
    return subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', '22050', '-ac', '1',
                           '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k', '-write_xing', '0',
                           '-id3v2_version', '0', '-f', 'mp3', '-'], input=samples,
                          stdout=subprocess.PIPE, check=True).stdout


def build(group):
    path, texts = group
    clips = [synthesize(text) for text in texts]
    header = json.dumps([[text, len(data)] for text, data in zip(texts, clips)],
                        ensure_ascii=False, separators=(',', ':')).encode()
    path.write_bytes(struct.pack('<I', len(header)) + header + b''.join(clips))
    return path


def check(group):
    path, texts = group
    data = path.read_bytes()
    offset = 4 + struct.unpack_from('<I', data)[0]
    header = json.loads(data[4:offset])
    assert [text for text, _ in header] == texts, path
    for text, size in header:
        assert size > 1000 and data[offset:offset+2] == b'\xff\xf3', (path, text)
        offset += size
    assert offset == len(data), path
    return len(texts)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--model', help='Regenerate with the specified local .onnx file. Default: verify only.')
    cli.add_argument('--jobs', type=int, default=1)
    cli.add_argument('--manifest', action='store_true', help='Update the size and digest table in speech.js')
    args = cli.parse_args()
    packs = list(phrases())
    if args.model:
        for file, expected in [(args.model, MODEL), (args.model + '.json', CONFIG)]:
            if sha256(Path(file).read_bytes()).hexdigest() != expected:
                cli.error('Unexpected model or configuration: ' + file)
        OUT.mkdir(exist_ok=True, parents=True)
        with ProcessPoolExecutor(args.jobs, initializer=init_voice, initargs=(args.model,)) as pool:
            for name in pool.map(build, packs):
                print(name, flush=True)
    print('PASS', sum(map(check, packs)), 'Portuguese clips in', len(packs), 'packs')

    table = []
    for path, _ in packs:
        if path.name.startswith('c'):
            assert path.stem == f'c{len(table)}'
            content = path.read_bytes()
            table.append([len(content), base64.b64encode(sha256(content).digest()).decode()])
    player = Path('speech.js')
    source = player.read_text()
    line = 'const coursePacks = ' + json.dumps(table, separators=(',', ':'))
    if args.manifest:
        player.write_text(re.sub('^const coursePacks = .*$', line, source, flags=re.M))
    if line not in player.read_text().splitlines():
        cli.error('Course pack table differs. Run python3 tools/audio.py --manifest after rebuilding audio.')
