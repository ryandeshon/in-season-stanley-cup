"""Generate a small, seamless eight-frame pixel fire border (no raster downloads)."""
import math
from pathlib import Path
colors = ['#a51c08', '#ed3909', '#ff7610', '#ffc12b', '#fff091']
frames = []
for frame in range(8):
    phase = 2 * math.pi * frame / 8
    paths = [[] for _ in colors]
    for y in range(0, 320, 4):
        for x in range(0, 320, 4):
            cx, cy = x + 2, y + 2
            dx, dy = max(40-cx, cx-280, 0), max(40-cy, cy-280, 0)
            distance = max(dx,dy)
            if distance == 0: continue
            pos = cx if dy >= dx else cy
            # Continuous hot rim, with stepped tongues flowing along the perimeter.
            reach = 13 + 9 * (0.5 + 0.5 * math.sin(pos*.11-phase)) + 8 * (0.5 + 0.5 * math.sin(pos*.29+phase*2))
            if cy > 280: reach *= .7
            if distance > reach: continue
            heat = max(0, min(4, int((1-distance/reach)*5)))
            paths[heat].append(f'M{x} {y}h4v4h-4z')
    paths_svg = ''.join(f'<path fill="{color}" d="{"".join(path)}"/>' for color,path in zip(colors,paths))
    frames.append(f'<g style="animation-delay:-{frame / 10}s">{paths_svg}</g>')
# Keep every frame on the same coordinate grid. Translating a wide sprite at
# fractional mobile sizes changes pixel rounding from one frame to the next.
svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" '
       'viewBox="0 0 320 320" shape-rendering="crispEdges">'
       '<style>g{opacity:0;animation:fire .8s steps(1,end) infinite}'
       '@keyframes fire{0%{opacity:1}12.5%,100%{opacity:0}}'
       '@media(prefers-reduced-motion:reduce){g{animation:none}g:first-of-type{opacity:1}}'
       '</style>' + ''.join(frames) + '</svg>')
Path('src/assets/arcade/effects/streak-fire.svg').write_text(svg)
print(len(svg), 'bytes')
