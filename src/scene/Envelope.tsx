/** 밀랍으로 봉한 1842년 봉투 사진에서 잰 좌표. 656×438 기준. */
export const flap = 'M0 0H656V26L388 216Q334 262 282 214L0 20Z'

export const EnvelopeBack = () => <path className="env-back" d="M0 0H656V438H0Z" />

export const EnvelopeFront = () => (
  <g className="env-front">
    <path d="M0 20L300 231L0 398ZM656 26L370 230L656 418Z" />
    <path d="M0 438V398L282 220Q334 190 388 222L656 418V438Z" />
  </g>
)

export const Seal = () => (
  <g className="env-seal">
    <path d="M286 236Q284 204 304 196Q322 184 344 189Q368 192 374 212Q386 226 380 250Q380 276 358 282Q338 292 316 283Q292 280 290 258Q282 250 286 236Z" />
    <circle cx="334" cy="238" r="33" />
    <path className="note" d="M326 254V222L350 216V247M326 254a7 6 0 1 1-14 0a7 6 0 1 1 14 0M350 247a7 6 0 1 1-14 0a7 6 0 1 1 14 0" />
  </g>
)

export const ClosedEnvelope = () => (
  <>
    <EnvelopeBack />
    <EnvelopeFront />
    <path className="env-flap" d={flap} />
    <Seal />
  </>
)
