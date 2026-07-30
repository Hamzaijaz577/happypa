// Decorative lotus/petal motif that echoes the mark used in the Happy Petals logo.
// Used as a subtle watermark on hero and section backgrounds to tie the brand together.
export default function PetalMotif({ className = '', tone = 'light', style, ...rest }) {
  const fill = tone === 'light' ? '#FBF6EF' : '#421475'
  return (
    <svg
      viewBox="0 0 200 220"
      fill="none"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...rest}
    >
      <g opacity="0.9">
        <path d="M100 10 C112 55 118 95 100 140 C82 95 88 55 100 10Z" fill={fill} />
        <path d="M62 40 C82 70 95 100 92 140 C64 122 46 96 40 60 C48 52 55 45 62 40Z" fill={fill} />
        <path d="M138 40 C118 70 105 100 108 140 C136 122 154 96 160 60 C152 52 145 45 138 40Z" fill={fill} />
        <path d="M28 92 C54 108 76 128 84 160 C52 156 26 140 12 112 C17 105 22 98 28 92Z" fill={fill} />
        <path d="M172 92 C146 108 124 128 116 160 C148 156 174 140 188 112 C183 105 178 98 172 92Z" fill={fill} />
        <path d="M100 140 C110 155 112 170 100 190 C88 170 90 155 100 140Z" fill={fill} />
      </g>
    </svg>
  )
}
