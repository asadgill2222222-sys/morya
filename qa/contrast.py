"""Calculate WCAG contrast for the velvet palette and each action surface."""
from pathlib import Path
import re

site = Path(__file__).resolve().parents[1]
root = re.search(r':root\s*\{([^}]+)', (site/'site.css').read_text())[1]
colors = dict(re.findall(r'--([\w-]+):\s*(#[\da-fA-F]{6})\s*;', root))

def luminance(hex_value):
    rgb = [int(hex_value[i:i+2], 16)/255 for i in (1, 3, 5)]
    linear = [v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in rgb]
    return sum(v*w for v, w in zip(linear, (.2126, .7152, .0722)))

pairs = [(role, token, 'cream pale mauve tint', 4.5) for role,token in [('Headings','ink'),('Secondary text','soft'),('Links','accent'),('Controls','rose')]] + [('Primary button and floating link','cream','rose ink',4.5)]
rows = ['# Morya contrast', '', '| Element | FG | BG | Ratio | Needs | Pass |', '|---|---|---|---:|---:|---|']
failed = False
for role, fg, surfaces, needs in pairs:
    for bg in surfaces.split():
        low, high = sorted(map(luminance, (colors[fg], colors[bg])))
        ratio = (high+.05)/(low+.05)
        failed |= ratio < needs
        rows.append(f'| {role} | {fg} {colors[fg]} | {bg} {colors[bg]} | {ratio:.2f}:1 | {needs}:1 | {"Yes" if ratio >= needs else "No"} |')
rows += ['', 'Copper is used only for ornamental linework.']
(site/'contrast.md').write_text('\n'.join(rows)+'\n')
print('\n'.join(rows))
raise SystemExit(int(failed))
