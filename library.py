"""Sync portable skill folders between Skill Hub and coding agent harnesses."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import stat
import sys
import tempfile

LIBRARY = Path(__file__).resolve().parent / 'skills'
PLUGIN_NAME = 'skill-hub'
PLUGIN_MANIFEST = {
    'name': PLUGIN_NAME,
    'displayName': 'Skill Hub',
    'version': '1.0.0',
    'description': 'Portable personal AI workflows synced across Codex, Claude Code, and Antigravity.',
}
NAME = re.compile(r'[a-z0-9][a-z0-9-]{0,63}')
FRONTMATTER = re.compile(r'\A---\r?\n(.*?)\r?\n---(?:\r?\n|\Z)', re.S)
SECRET = re.compile(
    rb'-----BEGIN [^\n]*PRIVATE KEY-----|sk-[a-zA-Z0-9_-]{32,}|github_pat_[\w]{30,}|'
    rb'gh[pousr]_[\w]{30,}|AKIA[A-Z0-9]{16}|'
    rb'(?:password|api[_-]?key|secret|access_token)["\x27]?\s*[:=]\s*["\x27]?[\w/-]{12,}',
    re.I,
)
LOCAL_PATH = re.compile(
    r'(?:[A-Za-z]:[\\/]+Users[\\/]+[A-Za-z0-9_][A-Za-z0-9._-]*[\\/]'
    r'|(?<![A-Za-z0-9_.-])/(?:Users|home)/[A-Za-z0-9_][A-Za-z0-9._-]*/)',
)
TEXT_SUFFIXES = {
    '.md', '.txt', '.json', '.yaml', '.yml', '.toml',
    '.py', '.js', '.mjs', '.cjs', '.ts', '.sh', '.ps1', '.html', '.css',
}


class LinkError(ValueError):
    """Raised when a path or ancestor traverses a symlink or reparse point."""


def check_path(path):
    for part in (path, *path.parents):
        if os.path.lexists(part) and (
            part.is_symlink()
            or getattr(part.lstat(), 'st_file_attributes', 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT
        ):
            raise LinkError(f'Linked path blocked: {part}')


def validate_skill_md(skill_dir, raw_bytes):
    try:
        text = raw_bytes.decode('utf-8')
    except UnicodeDecodeError as exc:
        raise ValueError(f'SKILL.md must be UTF-8 in {skill_dir}') from exc
    match = FRONTMATTER.match(text)
    if not match:
        raise ValueError(f'SKILL.md missing YAML frontmatter in {skill_dir}')
    header = match.group(1)
    name_match = re.search(r'(?m)^name:\s*["\x27]?([a-z0-9][a-z0-9-]{0,63})["\x27]?\s*$', header)
    if not name_match or name_match.group(1) != skill_dir.name:
        raise ValueError(f'SKILL.md frontmatter name must match folder "{skill_dir.name}" in {skill_dir}')
    desc_match = re.search(
        r'(?ms)^description:\s*(?:[>|][-+]?\s*\r?\n((?:[ \t]+\S[^\r\n]*(?:\r?\n|$))+)|(\S[^\r\n]*))',
        header,
    )
    raw_desc = ((desc_match.group(1) or desc_match.group(2) or '') if desc_match else '').strip().strip('"\'')
    if not raw_desc:
        raise ValueError(f'SKILL.md missing non-empty description in {skill_dir}')


def digest(root):
    check_path(root)
    skill_md = root / 'SKILL.md'
    if not skill_md.is_file():
        raise ValueError(f'Missing SKILL.md in {root}')
    hashes = {}

    def walk(directory):
        for p in sorted(directory.iterdir()):
            check_path(p)
            if p.name.startswith('.') or p.name.lower() in {
                'credentials.json', 'auth.json', 'secrets.json', 'node_modules', '__pycache__',
            }:
                raise ValueError(f'Review excluded path: {p}')
            if p.is_dir():
                walk(p)
                continue
            if not p.is_file() or p.suffix.lower() in {'.key', '.pem', '.pfx', '.p12', '.zip', '.env'}:
                raise ValueError(f'Unsupported file: {p}')
            content = p.read_bytes()
            if SECRET.search(content):
                raise ValueError(f'Possible credential: {p}')
            if p == skill_md:
                validate_skill_md(root, content)
            if p.suffix.lower() in TEXT_SUFFIXES:
                try:
                    decoded = content.decode('utf-8')
                except UnicodeDecodeError as exc:
                    raise ValueError(f'Expected UTF-8 text in {p}') from exc
                hit = LOCAL_PATH.search(decoded)
                if hit:
                    raise ValueError(f'Machine-specific path ({hit.group(0)}) in {p}')
            hashes[p.relative_to(root).as_posix()] = hashlib.sha256(content).hexdigest()

    walk(root)
    return hashes


def safe_dest_digest(dest):
    check_path(dest)
    if not dest.is_dir():
        return None
    for p in dest.rglob('*'):
        check_path(p)
    try:
        return digest(dest)
    except LinkError:
        raise
    except ValueError:
        return None


def ensure_manifest(manifest_path, apply):
    check_path(manifest_path)
    if manifest_path.exists():
        if not manifest_path.is_file():
            raise ValueError(f'Invalid plugin manifest path: {manifest_path}')
        try:
            data = json.loads(manifest_path.read_text(encoding='utf-8'))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise ValueError(f'Malformed plugin.json: {manifest_path}') from exc
        if not isinstance(data, dict) or data.get('name') != PLUGIN_NAME:
            raise ValueError(f'Unexpected plugin.json name in {manifest_path}')
        return True
    print('Create' if apply else 'Preview', manifest_path)
    if apply:
        manifest_path.parent.mkdir(parents=True, exist_ok=True)
        manifest_path.write_text(json.dumps(PLUGIN_MANIFEST, indent=2) + '\n', encoding='utf-8', newline='\n')
    return True


def verify_manifest(manifest_path):
    check_path(manifest_path)
    if not manifest_path.is_file():
        print('MISSING MANIFEST', manifest_path)
        return False
    try:
        data = json.loads(manifest_path.read_text(encoding='utf-8'))
    except (UnicodeDecodeError, json.JSONDecodeError):
        print('INVALID MANIFEST', manifest_path)
        return False
    if not isinstance(data, dict) or data.get('name') != PLUGIN_NAME:
        print('INVALID MANIFEST', manifest_path)
        return False
    return True


def resolve_destination(harness, target):
    if target:
        return Path(os.path.abspath(target.expanduser())), None
    if harness == 'codex':
        home = Path(os.getenv('CODEX_HOME') or Path.home() / '.codex')
        return Path(os.path.abspath((home / 'skills').expanduser())), None
    if harness == 'claude':
        home = Path(os.getenv('CLAUDE_CONFIG_DIR') or Path.home() / '.claude')
        return Path(os.path.abspath((home / 'skills').expanduser())), None
    if harness == 'antigravity':
        cfg = Path(os.getenv('GEMINI_CONFIG_DIR') or Path.home() / '.gemini' / 'config')
        plugin_root = Path(os.path.abspath((cfg / 'plugins' / PLUGIN_NAME).expanduser()))
        return plugin_root / 'skills', plugin_root / 'plugin.json'
    raise ValueError(f'Unsupported harness: {harness}')


def transfer(source, dest, apply, backup):
    if source == dest or source in dest.parents or dest in source.parents:
        raise ValueError('Choose separate library and harness paths')
    hashes = digest(source)
    check_path(dest)
    exists = dest.exists()
    if exists and safe_dest_digest(dest) == hashes:
        print('OK', dest.name)
        return True
    if exists and not backup:
        print('CONFLICT (unchanged)', dest)
        return False
    if backup and exists:
        saved = backup / dest.name
        check_path(saved)
        if saved.exists() or any(saved in p.parents or p in saved.parents or saved == p for p in [dest, source]):
            raise ValueError(f'Choose a fresh backup folder outside both trees: {saved}')
        print('Backup', dest, '->', saved)
    print('Copy' if apply else 'Preview', source, '->', dest)
    if not apply:
        return True
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=dest.parent) as tmp:
        stage = Path(tmp) / dest.name
        shutil.copytree(source, stage, symlinks=True)
        if digest(stage) != hashes:
            raise ValueError(f'Source changed: {source}')
        if exists:
            saved.parent.mkdir(parents=True, exist_ok=True)
            dest.rename(saved)
        try:
            stage.rename(dest)
        except OSError:
            if exists and not os.path.lexists(dest):
                saved.rename(dest)
            raise
    return digest(dest) == hashes


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=['list', 'install', 'verify', 'capture'])
    parser.add_argument('names', nargs='*')
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--harness', choices=['codex', 'claude', 'antigravity'])
    group.add_argument('--target', type=Path, help='Harness skills directory')
    parser.add_argument('--apply', action='store_true')
    parser.add_argument('--backup', type=Path, help='Fresh backup directory on destination volume')
    args = parser.parse_intermixed_args(argv)
    if args.command == 'capture' and not args.names:
        parser.error('capture requires explicit skill names')
    if args.backup and (not args.names or args.command not in ('install', 'capture')):
        parser.error('--backup requires explicit names and install or capture')
    if args.command != 'list' and not (args.harness or args.target):
        parser.error('Choose --harness or --target')
    target, manifest = (None, None) if args.command == 'list' else resolve_destination(args.harness, args.target)
    backup = Path(os.path.abspath(args.backup.expanduser())) if args.backup else None
    if backup and LIBRARY.parent in (backup, *backup.parents):
        raise ValueError('Keep backups outside the checkout')
    names = args.names or sorted(p.name for p in LIBRARY.iterdir() if p.is_dir())
    if not names or not all(NAME.fullmatch(n) for n in names):
        raise ValueError('Expected lowercase skill names with letters, numbers and hyphens')
    success = True
    if manifest and args.command == 'install':
        ensure_manifest(manifest, args.apply)
    elif manifest and args.command == 'verify':
        success &= verify_manifest(manifest)
    for name in names:
        source, dest = LIBRARY / name, (target / name if target else None)
        if args.command == 'list':
            print(name, len(digest(source)), 'files')
        elif args.command == 'verify':
            expected = digest(source)
            matched = safe_dest_digest(dest) == expected
            print('OK' if matched else 'MISSING OR DIFFERENT', name)
            success &= matched
        else:
            if args.command == 'capture':
                source, dest = dest, source
            success &= transfer(source, dest, args.apply, backup)
    return 0 if success else 1


if __name__ == '__main__':
    try:
        sys.exit(main())
    except (ValueError, OSError) as exc:
        sys.exit(str(exc))
