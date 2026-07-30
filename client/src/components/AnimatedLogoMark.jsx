// The same six petals as PetalMotif, redrawn with a gold stroke so each one
// can "bloom" in with a stroke-draw + fill-fade, staggered outward from the
// centre bud — directly echoing how the mark looks on the real Happy Petals
// logo (purple petals, gold rim, on a blush ground).
const petals = [
  'M100 10 C112 55 118 95 100 140 C82 95 88 55 100 10Z', // centre spike
  'M62 40 C82 70 95 100 92 140 C64 122 46 96 40 60 C48 52 55 45 62 40Z',
  'M138 40 C118 70 105 100 108 140 C136 122 154 96 160 60 C152 52 145 45 138 40Z',
  'M28 92 C54 108 76 128 84 160 C52 156 26 140 12 112 C17 105 22 98 28 92Z',
  'M172 92 C146 108 124 128 116 160 C148 156 174 140 188 112 C183 105 178 98 172 92Z',
  'M100 140 C110 155 112 170 100 190 C88 170 90 155 100 140Z', // bud
]

export default function AnimatedLogoMark({ className = '', play = true }) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {petals.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength="1"
          fill="#421475"
          stroke="#E3C29A"
          strokeWidth="1.5"
          className={play ? 'animate-[bloomPetal_0.9s_ease-out_both]' : ''}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: play ? undefined : 0,
            fillOpacity: play ? undefined : 1,
            animationDelay: play ? `${i * 140}ms` : undefined,
          }}
        />
      ))}
    </svg>
  )
}
