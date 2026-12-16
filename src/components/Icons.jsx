export function Arrow({direction = 'right'}) {
  return <svg className={'arrow ' + direction} aria-hidden="true" viewBox="0 0 24 24" fill="none">
    <path d="M2 12H21M12 3L21 12L12 21" stroke="currentColor" strokeWidth="2.2"/>
  </svg>
}

export function Pin() {
  return <svg className="pin" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M20 9c0 6-8 13-8 13S4 15 4 9a8 8 0 1 1 16 0Z"/><circle cx="12" cy="9" r="2.8"/>
  </svg>
}

export function Rays() {
  return <svg className="rays" viewBox="0 0 110 95" aria-hidden="true">
    <path fill="currentColor" d="M5 56 19 1 34 5 14 60ZM25 64 77 9 90 23 32 71ZM39 80 106 64 109 81 40 90Z"/>
  </svg>
}

// Poster lettering with a curved lower edge around the product.
export function Poster(){
  return <svg viewBox="0 0 1200 325" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M0 0H120Q203 0 203 71V85Q203 135 158 146Q210 156 210 206V228Q210 295 130 306L0 325ZM85 57V121L98 120Q120 119 120 96V77Q120 57 99 57ZM85 178V252L102 250Q124 247 124 226V199Q124 176 101 177Z"/>
    <path d="M224 0H312V286L224 295ZM325 0H528V66H470V276L383 281V66H325ZM541 0H720V64H627V104H709V166H627V211H720V276Q633 272 541 274Z"/>
    <path d="M781 0H891L912 139L935 0H1043V303L966 294V138L940 291L880 286L856 134V284L781 279ZM1057 0H1200V71L1136 69V116L1191 119V188L1136 184V240L1200 247V325L1057 305Z"/>
  </svg>
}

export function Stamp({t}) {
  return <svg viewBox="0 0 170 170" className="stamp" aria-hidden="true">
    <defs>
      <path id="upper" d="M20 88A65 65 0 0 1 150 88"/>
      <path id="lower" d="M10 84A75 75 0 0 0 160 84"/>
    </defs>
    <g fill="currentColor" textAnchor="middle">
      <text><textPath href="#upper" startOffset="50%">{t.type.toUpperCase()}</textPath></text>
      <text><textPath href="#lower" startOffset="50%">{t.city.toUpperCase()} • {t.country}</textPath></text>
      <g transform="rotate(-12 85 85)">
        <path d="M131 104A50 50 0 1 1 114 44Q101 63 119 68Q106 87 126 86Q122 96 131 104Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round"/>
        <ellipse cx="70" cy="72" rx="5" ry="12"/><ellipse cx="94" cy="72" rx="5" ry="12"/>
        <path d="M57 94Q78 133 111 99M52 97L62 91M106 96L116 101" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <path d="M10 73L13 81L21 83L13 86L10 94L7 86L0 83L7 81ZM160 73L163 81L170 83L163 86L160 94L157 86L149 83L157 81Z"/>
    </g>
  </svg>
}
