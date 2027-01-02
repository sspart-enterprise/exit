import { Box } from '@mui/material';

// The House of Wonderland: a brass keyhole in a dark door, and the line of lit rooms behind it.
export const midnight = '#060F20';
export const lamp = '#F2D9A0';
export const carved = '"Marcellus", "Times New Roman", serif'; // lettering cut over a doorway; only the premium page uses it

// One unit is half the width of the nearest doorway. A point at depth z is drawn 1/z the size, around the point you look at.
const U = 100;
const at = (x, y, z) => `${((x * U) / z).toFixed(1)},${((y * U) / z).toFixed(1)}`;
const floor = 0.95;
const planes = [1, 2.08, 3.16, 4.96, 7.12]; // each on the edge of a row of tiles
const walls = ['#0B1A35', '#1A3157', '#3A4A66', '#8A7A5C', '#D0B47C'];

const arch = (z) => `M${at(-1, floor, z)}L${at(-1, -0.7, z)}A${U / z} ${U / z} 0 0 1 ${at(1, -0.7, z)}L${at(1, floor, z)}`;
const wall = (z) => `M${at(-40, -40, z)}L${at(40, -40, z)}L${at(40, floor, z)}L${at(-40, floor, z)}Z${arch(z)}Z`;

// Chessboard floor: dark tiles near the door, warmer as they near the light.
const tiles = [];
for (let row = 0; row < 24; row++) {
  const near = 0.28 + row * 0.36, far = near + 0.36;
  const reach = Math.ceil(10 * Math.min(near, 1.2));
  for (let c = -reach; c < reach; c++) {
    if ((row + c) % 2) continue;
    const [l, r] = [c * 0.5, c * 0.5 + 0.5];
    tiles.push({ z: near, d: `M${at(l, floor, near)}L${at(r, floor, near)}L${at(r, floor, far)}L${at(l, floor, far)}Z` });
  }
}

const svg = { position: 'absolute', width: 'calc(var(--u) * 2)', height: 'calc(var(--u) * 2)', left: 'calc(var(--u) * -1)', top: 'calc(var(--u) * -1)', overflow: 'visible', display: 'block' };

export function Rooms() {
  return (
    <Box component="svg" viewBox={`${-U} ${-U} ${U * 2} ${U * 2}`} aria-hidden sx={svg}>
      <defs>
        <radialGradient id="house-light" gradientUnits="userSpaceOnUse" cx="0" cy="0" r={U * 1.5}>
          <stop offset="0" stopColor="#FFF3D2" stopOpacity=".95" /><stop offset=".25" stopColor={lamp} stopOpacity=".5" /><stop offset="1" stopColor={lamp} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="house-floor" gradientUnits="userSpaceOnUse" x1="0" y1={(floor * U) / 7} x2="0" y2={floor * U * 2.4}>
          <stop offset="0" stopColor="#FFF0CC" /><stop offset=".3" stopColor="#D9BE88" /><stop offset=".62" stopColor="#5E6376" /><stop offset="1" stopColor="#15264A" />
        </linearGradient>
      </defs>
      <rect x="-4000" y="-4000" width="8000" height="8000" fill={midnight} />
      <rect x={-U} y={-U} width={U * 2} height={U + (floor * U) / 8.92} fill="#FFF6DF" />
      {[...planes].reverse().map((z, i) => {
        const k = planes.length - 1 - i;
        const next = planes[k + 1] ?? 9;
        return (
          <g key={z}>
            {/* the floor between this doorway and the next, then the wall around the doorway */}
            <path d={tiles.filter((t) => t.z >= z - 0.01 && t.z < next).map((t) => t.d).join('')} fill="url(#house-floor)" />
            <path d={wall(z)} fill={walls[k]} fillRule="evenodd" />
            <path d={arch(z)} fill="none" stroke={lamp} strokeOpacity={0.55 + k * 0.1} strokeWidth={2.2 / z} />
          </g>
        );
      })}
      <path d={tiles.filter((t) => t.z < 1).map((t) => t.d).join('')} fill="url(#house-floor)" />
      <circle r={U * 1.5} fill="url(#house-light)" />
    </Box>
  );
}

const hole = 'M-13,8A24,24 0 1 1 13,8L24,66L-24,66Z';
export function Door() {
  return (
    <Box component="svg" viewBox={`${-U} ${-U} ${U * 2} ${U * 2}`} aria-hidden sx={svg}>
      <defs>
        <linearGradient id="house-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E3B4" /><stop offset=".35" stopColor="#B8913F" /><stop offset=".6" stopColor="#7A5B22" /><stop offset="1" stopColor="#E3C586" />
        </linearGradient>
        <radialGradient id="house-spill" gradientUnits="userSpaceOnUse" cx="0" cy="10" r="330">
          <stop offset="0" stopColor={lamp} stopOpacity=".3" /><stop offset=".4" stopColor={lamp} stopOpacity=".08" /><stop offset="1" stopColor={lamp} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={`M-4000,-4000H4000V4000H-4000Z${hole}`} fill={midnight} fillRule="evenodd" />
      <path d={`M-400,-400H400V400H-400Z${hole}`} fill="url(#house-spill)" fillRule="evenodd" />
      <path d={`M0,-58C34,-58 52,-34 46,-2C42,22 44,62 50,92H-50C-44,62 -42,22 -46,-2C-52,-34 -34,-58 0,-58Z${hole}`} fill="url(#house-brass)" fillRule="evenodd" />
      <path d={hole} fill="none" stroke="#FFF3D2" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </Box>
  );
}
