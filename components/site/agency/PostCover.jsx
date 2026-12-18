/* A cover for articles without a picture: a small pixel drawing for the topic, in the logo's colours. No image files. */
const ART = {
  guides: ['..####....', '.##..##...', '.#....####', '.##..##.#.', '..####..#.'],
  'web-development': ['##########', '#.#......#', '##########', '#.###.##.#', '#.###....#', '##########'],
  seo: ['..####....', '.#....#...', '#..##..#..', '#......#..', '.#....#...', '..####.#..', '.......##.', '........##'],
  marketing: ['##########', '##......##', '#.##..##.#', '#...##...#', '#........#', '##########'],
  'ai-automation': ['....##....', '...##.....', '..##......', '.#######..', '....##....', '...##.....', '..##......'],
  video: ['##########', '#...#....#', '#...##...#', '#...###..#', '#...##...#', '#...#....#', '##########'],
};
const RAMP = ['#00CFFF', '#2C95FF', '#4B5BFF', '#6E50FF', '#8B45FF', '#B548FF', '#E04BFF'];
const seed = (s) => [...String(s)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

export default function PostCover({ post: p, className = '', title = true }) {
  const art = ART[p.category] || ART.guides; const n = seed(p.slug);
  const W = 32; const H = 18; const w = art[0].length; const x0 = W - w - 3; const y0 = Math.floor((H - art.length) / 2) - 1;
  let r = n || 1; const next = () => { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; r >>>= 0; return r; };
  const dust = Array.from({ length: 30 }, () => ({ x: 4 + (next() % (W - 4)), y: next() % H, o: 0.15 + (next() % 40) / 100 }));
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#160A3E] ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {dust.map((d, i) => <rect key={i} x={d.x + 0.1} y={d.y + 0.1} width=".8" height=".8" rx=".08" fill={RAMP[(d.x + d.y) % 7]} opacity={d.o * 0.6} />)}
        <g className="pc-art">{art.flatMap((row, y) => [...row].map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x0 + x + 0.06} y={y0 + y + 0.06} width=".88" height=".88" rx=".1" fill={RAMP[Math.min(6, Math.floor(((x + y) / (w + art.length)) * 7))]} /> : null)))}</g>
      </svg>
      {title && <p className="absolute bottom-0 left-0 max-w-[62%] p-5 font-display text-[1.15rem] font-medium leading-tight text-white sm:p-6">{p.title}</p>}
    </div>
  );
}
