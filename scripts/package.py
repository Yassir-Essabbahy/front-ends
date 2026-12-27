"""Build the static gallery and one reproducible, verified archive per portfolio."""
import re
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
DOWNLOADS = ROOT / 'downloads'
DIST = ROOT / 'dist'


def package(folder):
    files = sorted(p for p in folder.rglob('*') if p.is_file())
    if not (folder / 'index.html').is_file() or not any(p.stem == 'README' for p in files):
        raise ValueError(f'{folder.name} requires index.html and a README')
    target = DOWNLOADS / f'{folder.name}.zip'
    with ZipFile(target, 'w') as archive:
        for path in files:
            relative = path.relative_to(folder)
            if any(part.startswith('.') for part in relative.parts) or not path.resolve().is_relative_to(folder):
                raise ValueError(f'Unexpected file in public template: {path}')
            archive.writestr(ZipInfo(relative.as_posix()), path.read_bytes(), compress_type=ZIP_DEFLATED)
    with ZipFile(target) as archive:
        for path in files:
            if archive.read(path.relative_to(folder).as_posix()) != path.read_bytes():
                raise ValueError(f'ZIP mismatch: {path}')
    print(f'{folder.name}: {len(files)} files, {target.stat().st_size:,} bytes verified')
    return target


def main():
    DOWNLOADS.mkdir(exist_ok=True)
    catalog = (ROOT / 'gallery/app.js').read_text(encoding='utf-8')
    names = re.findall(r"\bid:\s*'([a-z0-9-]+)'", catalog)
    if not names or len(set(names)) != len(names):
        raise ValueError('Check gallery/app.js for missing or duplicated portfolio IDs')
    with TemporaryDirectory(dir=ROOT) as temp:
        build = Path(temp)
        shutil.copy2(ROOT / 'index.html', build)
        shutil.copytree(ROOT / 'gallery', build / 'gallery')
        (build / 'downloads').mkdir()
        for name in names:
            source = ROOT / 'templates' / name
            preview = build / 'gallery' / 'previews' / (name + '.webp')
            if not preview.is_file():
                raise ValueError(f'Missing gallery image for {name}')
            archive = package(source)
            shutil.copy2(archive, build / 'downloads')
            shutil.copytree(source, build / 'templates' / name)
        if DIST.exists():
            if DIST.is_symlink() or DIST.resolve() != ROOT / 'dist':
                raise ValueError('Refusing to replace a redirected output folder')
            if not (DIST / '.gallery-build').is_file():
                raise ValueError('dist contains non-generated files. Choose an empty destination.')
            shutil.rmtree(DIST)
        shutil.copytree(build, DIST)
        (DIST / '.gallery-build').touch()
    print('Ready to serve:', DIST)


if __name__ == '__main__':
    main()
