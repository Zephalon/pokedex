"""Shared paths, HTTP session and file helpers of the scraper scripts."""
import json
import shutil
import subprocess
from pathlib import Path

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

API = 'https://pokeapi.co/api/v2/'
LANGUAGE = 'de'
FALLBACK_LANGUAGE = 'en'

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
SRC_DATA = ROOT / 'src' / 'data'

# artwork is served as WebP (about 70 % smaller than the PNG from PokeAPI)
CWEBP = shutil.which('cwebp')
if not CWEBP:
    raise SystemExit('cwebp is required to convert the artwork: brew install webp')
CWEBP_ARGS = ['-quiet', '-q', '82', '-alpha_q', '90', '-m', '6']

# cries come as Ogg Vorbis, which older Safari versions cannot play: serve them as MP3
FFMPEG = shutil.which('ffmpeg')
if not FFMPEG:
    raise SystemExit('ffmpeg is required to convert the cries: brew install ffmpeg')
FFMPEG_ARGS = ['-loglevel', 'error', '-y', '-ac', '1', '-b:a', '64k']

session = requests.Session()
session.headers['User-Agent'] = 'pokedex-scraper'
session.mount('https://', HTTPAdapter(max_retries=Retry(total=5, backoff_factor=1, status_forcelist=[429, 500, 502, 503, 504])))

missing = {'sprites': [], 'artwork': [], 'cries': [], 'evolutions': [], 'names': []}


def get_json(url):
    response = session.get(url, timeout=30)
    response.raise_for_status()
    return response.json()


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, 'w') as f:
        json.dump(data, f)


def download(url, path, kind, label):
    """Download a binary file; record it as missing instead of failing the whole run."""
    if not url:
        missing[kind].append(label)
        return
    try:
        response = session.get(url, timeout=30)
        response.raise_for_status()
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(response.content)
    except requests.RequestException as error:
        print(f'  Could not save {kind} for {label}: {error}')
        missing[kind].append(label)


def to_webp(path, kind, label):
    """Convert a downloaded PNG to WebP next to it and remove the PNG."""
    if not path.exists():
        return
    try:
        subprocess.run([CWEBP, *CWEBP_ARGS, str(path), '-o', str(path.with_suffix('.webp'))], check=True)
        path.unlink()
    except subprocess.CalledProcessError as error:
        print(f'  Could not convert {kind} for {label}: {error}')
        missing[kind].append(label)


def to_mp3(path, kind, label):
    """Convert a downloaded audio file to MP3 next to it and remove the original."""
    if not path.exists():
        return
    try:
        subprocess.run([FFMPEG, '-i', str(path), *FFMPEG_ARGS, str(path.with_suffix('.mp3'))], check=True)
        path.unlink()
    except subprocess.CalledProcessError as error:
        print(f'  Could not convert {kind} for {label}: {error}')
        missing[kind].append(label)


def save_cry(pokemon_data, species_id, label):
    """Download the latest cry of a pokemon as public/pokemon_cries/[species_id].mp3."""
    path = PUBLIC / 'pokemon_cries' / (str(species_id) + '.ogg')
    download((pokemon_data.get('cries') or {}).get('latest'), path, 'cries', label)
    to_mp3(path, 'cries', label)


def report_missing():
    for kind, labels in missing.items():
        if labels:
            print(f'Missing {kind} ({len(labels)}): {", ".join(labels)}')


def localized_name(names, label):
    """Return the name in LANGUAGE, falling back to FALLBACK_LANGUAGE."""
    by_language = {row['language']['name']: row['name'] for row in names}
    if LANGUAGE not in by_language:
        missing['names'].append(label)
    return by_language.get(LANGUAGE) or by_language.get(FALLBACK_LANGUAGE) or label
