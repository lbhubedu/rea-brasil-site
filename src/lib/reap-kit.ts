// Utilitários incluídos apenas no ZIP da edição brasileira. Não são executados pelo servidor.
export const kitFiles: Record<string, string> = {
  "setup.sh": `#!/bin/sh
set -eu
cd "$(dirname "$0")"
exec python3 tools/instalar.py "$@"
`,
  "setup.bat": `@echo off\r\ncd /d "%~dp0"\r\npy -3 tools\\instalar.py %*\r\nexit /b %errorlevel%\r\n`,
  "tools/build_system_prompt.py": `from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent

def build():
    text = (ROOT / 'readme.md').read_text(encoding='utf-8')
    (ROOT / 'system_prompt.md').write_text(text, encoding='utf-8')

if __name__ == '__main__':
    build()
    print('Documento único atualizado a partir de readme.md.')
`,
  "tools/build_skills.py": `import json, re, unicodedata
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent

def slug(text):
    clean = unicodedata.normalize('NFKD', text).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', clean).strip('-')

def build():
    source = (ROOT / 'readme.md').read_text(encoding='utf-8')
    parts = re.split(r'(?m)^## (.+)$', source)
    shared = 'Somente materiais autorizados. Responda em português, cite evidências e peça aprovação antes de executar ações.'
    extras = {'Índice': 'reap-prompts', 'Roteiro coringa': 'reap-coringa', 'Como escrever prompts': 'reap-dicas'}
    result = []
    for title, body in zip(parts[1::2], parts[2::2]):
        match = re.fullmatch(r'(\\d{2}) — (.+)', title)
        name = 'reap-' + match[1] + '-' + slug(match[2]) if match else extras.get(title)
        if not name: continue
        header = '---\\nname: ' + name + '\\ndescription: ' + json.dumps('Roteiros REAP em português: ' + title, ensure_ascii=False) + '\\n---\\n\\n'
        result.append((name, header + '## ' + title + '\\n' + body.strip() + '\\n\\n' + shared + '\\n\\nREAP © 2025 Joas Antonio dos Santos. Licença MIT; consulte LICENSE.\\n'))
    if len(result) != 26 or len({n for n, _ in result}) != 26:
        raise ValueError('Índice incompleto: confira os 23 capítulos, o índice, o coringa e as dicas em readme.md.')
    for name, text in result:
        dest = ROOT / 'Skills' / name
        dest.mkdir(parents=True, exist_ok=True)
        (dest / 'SKILL.md').write_text(text, encoding='utf-8')

if __name__ == '__main__':
    build()
    print('26 habilidades geradas a partir de readme.md.')
`,
  "tools/instalar.py": `import argparse, shutil
from pathlib import Path
from build_skills import build as skills
from build_system_prompt import build as document
root = Path(__file__).resolve().parent.parent
home = Path.home()
paths = {'hermes': home/'.hermes/skills', 'claude-code': home/'.claude/skills', 'codex': home/'.codex/skills', 'antigravity': home/'.gemini/config/skills'}
p = argparse.ArgumentParser(description='Instalar apenas as instruções REAP desta edição brasileira.')
p.add_argument('agente', nargs='?', choices=list(paths) + ['all'])
p.add_argument('--plano', action='store_true', help='Mostrar o plano sem escrever arquivos.')
a = p.parse_args()
selected = list(paths) if a.agente == 'all' else [a.agente] if a.agente else [k for k,v in paths.items() if v.parent.is_dir()]
if not selected:
    print('Nenhum agente detectado. Selecione hermes, claude-code, codex ou antigravity, ou siga a instalação manual do LEIA-ME.md.')
    raise SystemExit(0)
print('Plano: gerar 26 instruções locais a partir de readme.md e copiar as pastas ausentes para:')
for k in selected: print('  ', k, paths[k])
print('Pacotes existentes serão preservados. Nenhuma conexão de rede ou instalação de REA será feita.')
if a.plano: raise SystemExit(0)
if input('Digite INSTALAR para aprovar: ').strip() != 'INSTALAR':
    print('Cancelado. Nenhum arquivo alterado.')
    raise SystemExit(0)
skills(); document()
count = skipped = 0
for k in selected:
    dest = paths[k]; dest.mkdir(parents=True, exist_ok=True)
    for src in sorted((root/'Skills').glob('reap-*')):
        target = dest/src.name
        if not src.is_dir() or src.is_symlink() or not (src/'SKILL.md').is_file(): continue
        if target.exists() or target.is_symlink(): skipped += 1; continue
        target.mkdir(); shutil.copy2(src/'SKILL.md', target/'SKILL.md'); shutil.copy2(root/'LICENSE', target/'LICENSE'); count += 1
print(f'{count} habilidades instaladas. {skipped} pacotes existentes preservados. Reinicie o agente e peça a lista de habilidades.')
`,
};
