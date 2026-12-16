import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import library


def skill_doc(name='example', desc='Portable test skill.', body='Original workflow.'):
    return f'---\nname: {name}\ndescription: {desc}\n---\n\n{body}\n'


class Migration(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.base = Path(folder.name)
        self.lib = self.base / 'repo' / 'skills'
        self.target = self.base / 'assistant'
        self.source = self.lib / 'example'
        self.source.mkdir(parents=True)
        (self.source / 'SKILL.md').write_text(skill_doc(), encoding='utf-8')
        self.dest = self.target / 'example' / 'SKILL.md'
        mock = patch.object(library, 'LIBRARY', self.lib)
        mock.start()
        self.addCleanup(mock.stop)

    def call(self, *args):
        return library.main([*args, '--target', str(self.target)])

    def test_round_trip(self):
        self.assertEqual(self.call('install'), 0)
        self.assertFalse(self.target.exists())
        self.assertEqual(self.call('install', '--apply'), 0)
        self.assertEqual(self.call('verify'), 0)
        self.dest.write_text(skill_doc(body='Edited workflow.'), encoding='utf-8')
        self.assertEqual(self.call('verify'), 1)
        self.assertEqual(self.call('install', '--apply'), 1)
        self.assertIn('Edited workflow.', self.dest.read_text(encoding='utf-8'))
        backup = self.base / 'backup'
        self.assertEqual(self.call('capture', 'example', '--apply', '--backup', str(backup)), 0)
        self.assertIn('Original workflow.', (backup / 'example/SKILL.md').read_text(encoding='utf-8'))
        self.assertEqual(self.call('verify'), 0)

    def test_antigravity_harness(self):
        gemini_cfg = self.base / 'gemini-config'
        with patch.dict(os.environ, {'GEMINI_CONFIG_DIR': str(gemini_cfg)}):
            self.assertEqual(library.main(['verify', '--harness', 'antigravity']), 1)
            self.assertEqual(library.main(['install', '--harness', 'antigravity']), 0)
            plugin_dir = gemini_cfg / 'plugins' / 'skill-hub'
            self.assertFalse(plugin_dir.exists())
            self.assertEqual(library.main(['install', '--harness', 'antigravity', '--apply']), 0)
            manifest = json.loads((plugin_dir / 'plugin.json').read_text(encoding='utf-8'))
            self.assertEqual(manifest['name'], 'skill-hub')
            self.assertTrue((plugin_dir / 'skills' / 'example' / 'SKILL.md').is_file())
            self.assertEqual(library.main(['verify', '--harness', 'antigravity']), 0)

    def test_upgrade_legacy_dest_with_local_path(self):
        legacy = self.target / 'example'
        legacy.mkdir(parents=True)
        (legacy / 'SKILL.md').write_text(
            skill_doc(body='Work in C:/Users/alice/Documents/site first.'),
            encoding='utf-8',
        )
        self.assertEqual(self.call('verify'), 1)
        self.assertEqual(self.call('install', '--apply'), 1)
        with self.assertRaises(ValueError):
            self.call('capture', 'example', '--apply', '--backup', str(self.base / 'cap-bak'))
        backup = self.base / 'legacy-backup'
        self.assertEqual(self.call('install', 'example', '--apply', '--backup', str(backup)), 0)
        self.assertEqual(self.call('verify'), 0)

    def test_rejections(self):
        with self.assertRaises(ValueError):
            self.call('install', '../example', '--apply')
        for name, text in [
            ('auth.json', '{}'),
            ('config.txt', 'api_key=' + 'a' * 20),
            ('notes.md', 'Hardcoded C:\\Users\\alice\\project path'),
            ('posix.md', 'Hardcoded /Users/alice/project path'),
        ]:
            f = self.source / name
            f.write_text(text, encoding='utf-8')
            with self.assertRaises(ValueError):
                self.call('install', '--apply')
            f.unlink()
        for bad_skill in [
            'No frontmatter at all',
            '---\nname: wrong-name\ndescription: Valid desc\n---\nBody',
            '---\nname: example\ndescription: ""\n---\nBody',
        ]:
            (self.source / 'SKILL.md').write_text(bad_skill, encoding='utf-8')
            with self.assertRaises(ValueError):
                self.call('install', '--apply')
        (self.source / 'SKILL.md').write_text(
            skill_doc(
                body='Portable ~/.codex/skills, C:\\Users\\<user>\\..., and https://example.com/Users/guide/ are fine.',
            ),
            encoding='utf-8',
        )
        self.assertEqual(self.call('install', '--apply'), 0)

    def test_link(self):
        try:
            (self.source / 'ref').symlink_to(self.source / 'SKILL.md')
        except OSError:
            if os.name != 'nt':
                raise
            self.target.mkdir()
            subprocess.run(
                ['cmd.exe', '/d', '/c', 'mklink', '/J', str(self.source / 'ref'), str(self.target)],
                check=True,
                capture_output=True,
            )
        with self.assertRaises(ValueError):
            self.call('install', '--apply')


if __name__ == '__main__':
    unittest.main()
