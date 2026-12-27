/**
 * Offline-ready geometric SVG diagrams encoded as Base64 data URIs.
 *
 * Works 100% offline across Android (expo-image AndroidSVG), iOS (SVGCoder),
 * Web, and Node.js integrity tests without requiring network access.
 */

const BASE64_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function encodeUtf8ToBytes(str: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < str.length; i += 1) {
    let code = str.charCodeAt(i);
    if (code < 0x80) {
      bytes.push(code);
    } else if (code < 0x800) {
      bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
    } else if ((code & 0xfc00) === 0xd800 && i + 1 < str.length) {
      const next = str.charCodeAt(i + 1);
      if ((next & 0xfc00) === 0xdc00) {
        code = 0x10000 + (((code & 0x3ff) << 10) | (next & 0x3ff));
        i += 1;
        bytes.push(
          0xf0 | (code >> 18),
          0x80 | ((code >> 12) & 0x3f),
          0x80 | ((code >> 6) & 0x3f),
          0x80 | (code & 0x3f)
        );
      }
    } else {
      bytes.push(
        0xe0 | (code >> 12),
        0x80 | ((code >> 6) & 0x3f),
        0x80 | (code & 0x3f)
      );
    }
  }
  return bytes;
}

export function svgToDataUri(svg: string): string {
  const bytes = encodeUtf8ToBytes(svg.trim());
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    const triplet = (b0 << 16) | (b1 << 8) | b2;

    out += BASE64_CHARS[(triplet >> 18) & 0x3f];
    out += BASE64_CHARS[(triplet >> 12) & 0x3f];
    out += i + 1 < bytes.length ? BASE64_CHARS[(triplet >> 6) & 0x3f] : '=';
    out += i + 2 < bytes.length ? BASE64_CHARS[triplet & 0x3f] : '=';
  }
  return `data:image/svg+xml;base64,${out}`;
}

/**
 * Labelled Circle Sector showing centre O, radius r, central angle θ, and arc length L.
 */
export const DIAGRAM_CIRCLE_SECTOR = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" width="360" height="220">
  <rect width="360" height="220" rx="14" fill="#FFFFFF"/>
  <!-- Full faint reference circle -->
  <circle cx="150" cy="118" r="82" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5 5"/>
  <!-- Shaded sector (0° to 65° counter-clockwise from horizontal right) -->
  <path d="M 150 118 L 232 118 A 82 82 0 0 0 184.6 43.7 Z" fill="#CCFBF1" stroke="#0B7A62" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Highlighted Arc L -->
  <path d="M 232 118 A 82 82 0 0 0 184.6 43.7" fill="none" stroke="#E59400" stroke-width="4" stroke-linecap="round"/>
  <!-- Angle arc for theta -->
  <path d="M 180 118 A 30 30 0 0 0 162.7 90.8" fill="none" stroke="#094B3C" stroke-width="2"/>
  <!-- Centre point O -->
  <circle cx="150" cy="118" r="4" fill="#094B3C"/>
  <!-- Labels -->
  <text x="136" y="130" font-family="sans-serif" font-size="14" font-weight="700" fill="#094B3C">O</text>
  <text x="190" y="136" font-family="sans-serif" font-size="14" font-weight="700" fill="#0B7A62" text-anchor="middle">r</text>
  <text x="155" y="75" font-family="sans-serif" font-size="14" font-weight="700" fill="#0B7A62" text-anchor="middle">r</text>
  <text x="184" y="106" font-family="sans-serif" font-size="15" font-weight="700" fill="#094B3C">θ</text>
  <text x="236" y="70" font-family="sans-serif" font-size="13" font-weight="700" fill="#B45309">Arc L</text>
  <!-- Formula legend box -->
  <rect x="252" y="128" width="96" height="72" rx="10" fill="#F1F5F9" stroke="#E2E8F0" stroke-width="1"/>
  <text x="300" y="149" font-family="sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">SECTOR</text>
  <text x="300" y="168" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#094B3C" text-anchor="middle">A = (θ/360)πr²</text>
  <text x="300" y="187" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#B45309" text-anchor="middle">L = (θ/360)2πr</text>
</svg>
`);

/**
 * Labelled Circle Theorem diagram: Angle at the Centre (2θ) = 2 × Angle at the Circumference (θ).
 */
export const DIAGRAM_CIRCLE_THEOREM = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" width="360" height="220">
  <rect width="360" height="220" rx="14" fill="#FFFFFF"/>
  <!-- Circle -->
  <circle cx="150" cy="112" r="82" fill="#F8FAFC" stroke="#094B3C" stroke-width="2.5"/>
  <!-- Inscribed angle lines B-A and B-C (B at top: 150,30; A at bottom-left: 84,160; C at bottom-right: 216,160) -->
  <line x1="150" y1="30" x2="84" y2="160" stroke="#0B7A62" stroke-width="2.2"/>
  <line x1="150" y1="30" x2="216" y2="160" stroke="#0B7A62" stroke-width="2.2"/>
  <!-- Centre angle lines O-A and O-C -->
  <line x1="150" y1="112" x2="84" y2="160" stroke="#E59400" stroke-width="2.5"/>
  <line x1="150" y1="112" x2="216" y2="160" stroke="#E59400" stroke-width="2.5"/>
  <!-- Highlighted minor arc AC -->
  <path d="M 84 160 A 82 82 0 0 0 216 160" fill="none" stroke="#0B7A62" stroke-width="4" stroke-linecap="round"/>
  <!-- Angle arcs -->
  <path d="M 136 58 A 30 30 0 0 0 164 58" fill="#CCFBF1" stroke="#0B7A62" stroke-width="1.8"/>
  <path d="M 131 126 A 24 24 0 0 0 169 126" fill="#FEF3C7" stroke="#E59400" stroke-width="2"/>
  <!-- Vertices -->
  <circle cx="150" cy="112" r="4" fill="#094B3C"/>
  <circle cx="150" cy="30" r="4" fill="#0B7A62"/>
  <circle cx="84" cy="160" r="4" fill="#094B3C"/>
  <circle cx="216" cy="160" r="4" fill="#094B3C"/>
  <!-- Vertex & Angle labels -->
  <text x="150" y="21" font-family="sans-serif" font-size="13" font-weight="700" fill="#0B7A62" text-anchor="middle">B</text>
  <text x="150" y="74" font-family="sans-serif" font-size="13" font-weight="700" fill="#0B7A62" text-anchor="middle">θ</text>
  <text x="137" y="109" font-family="sans-serif" font-size="13" font-weight="700" fill="#094B3C">O</text>
  <text x="150" y="143" font-family="sans-serif" font-size="13.5" font-weight="800" fill="#B45309" text-anchor="middle">2θ</text>
  <text x="72" y="172" font-family="sans-serif" font-size="13" font-weight="700" fill="#094B3C">A</text>
  <text x="222" y="172" font-family="sans-serif" font-size="13" font-weight="700" fill="#094B3C">C</text>
  <!-- Legend card -->
  <rect x="246" y="68" width="102" height="84" rx="10" fill="#F1F5F9" stroke="#E2E8F0" stroke-width="1"/>
  <text x="297" y="90" font-family="sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">THEOREM</text>
  <text x="297" y="112" font-family="sans-serif" font-size="12" font-weight="800" fill="#B45309" text-anchor="middle">∠AOC = 2θ</text>
  <text x="297" y="132" font-family="sans-serif" font-size="12" font-weight="800" fill="#0B7A62" text-anchor="middle">∠ABC = θ</text>
</svg>
`);

/**
 * Labelled Cyclic Quadrilateral PQRS diagram for Practice Quiz (∠P = 74°, find ∠R).
 */
export const DIAGRAM_CYCLIC_QUAD = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" width="360" height="220">
  <rect width="360" height="220" rx="14" fill="#FFFFFF"/>
  <!-- Circle -->
  <circle cx="156" cy="110" r="82" fill="#F8FAFC" stroke="#094B3C" stroke-width="2.5"/>
  <!-- Cyclic Quad PQRS vertices on circle -->
  <!-- P(96,54), Q(212,48), R(226,154), S(92,162) -->
  <polygon points="96,54 212,48 226,154 92,162" fill="#CCFBF1" fill-opacity="0.45" stroke="#0B7A62" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Angle highlight at P -->
  <circle cx="96" cy="54" r="4.5" fill="#E59400"/>
  <circle cx="212" cy="48" r="4" fill="#094B3C"/>
  <circle cx="226" cy="154" r="4.5" fill="#1D4ED8"/>
  <circle cx="92" cy="162" r="4" fill="#094B3C"/>
  <!-- Labels -->
  <text x="80" y="50" font-family="sans-serif" font-size="14" font-weight="800" fill="#094B3C">P</text>
  <text x="220" y="44" font-family="sans-serif" font-size="14" font-weight="800" fill="#094B3C">Q</text>
  <text x="234" y="166" font-family="sans-serif" font-size="14" font-weight="800" fill="#1D4ED8">R</text>
  <text x="78" y="172" font-family="sans-serif" font-size="14" font-weight="800" fill="#094B3C">S</text>
  <text x="115" y="76" font-family="sans-serif" font-size="13.5" font-weight="800" fill="#B45309">74°</text>
  <text x="200" y="144" font-family="sans-serif" font-size="15" font-weight="800" fill="#1D4ED8">?</text>
  <!-- Legend -->
  <rect x="256" y="74" width="92" height="72" rx="10" fill="#F1F5F9" stroke="#E2E8F0" stroke-width="1"/>
  <text x="302" y="96" font-family="sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">CYCLIC QUAD</text>
  <text x="302" y="116" font-family="sans-serif" font-size="12" font-weight="800" fill="#B45309" text-anchor="middle">∠P = 74°</text>
  <text x="302" y="135" font-family="sans-serif" font-size="12" font-weight="800" fill="#1D4ED8" text-anchor="middle">∠R = ?</text>
</svg>
`);

/**
 * Labelled Right Circular Cone showing radius r, vertical height h, and slant height l.
 */
export const DIAGRAM_RIGHT_CONE = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" width="360" height="220">
  <rect width="360" height="220" rx="14" fill="#FFFFFF"/>
  <!-- Cone body fill -->
  <path d="M 148 34 L 78 166 A 70 22 0 0 0 218 166 Z" fill="#CCFBF1" fill-opacity="0.55" stroke="none"/>
  <!-- Back half of base ellipse (dashed) -->
  <path d="M 78 166 A 70 22 0 0 1 218 166" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="5 4"/>
  <!-- Front half of base ellipse -->
  <path d="M 78 166 A 70 22 0 0 0 218 166" fill="none" stroke="#094B3C" stroke-width="2.5"/>
  <!-- Slant sides -->
  <line x1="148" y1="34" x2="78" y2="166" stroke="#094B3C" stroke-width="2.5"/>
  <line x1="148" y1="34" x2="218" y2="166" stroke="#E59400" stroke-width="3"/>
  <!-- Height h & Radius r -->
  <line x1="148" y1="34" x2="148" y2="166" stroke="#0B7A62" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="148" y1="166" x2="218" y2="166" stroke="#0B7A62" stroke-width="2.2"/>
  <!-- Right-angle square -->
  <polyline points="148,154 160,154 160,166" fill="none" stroke="#0B7A62" stroke-width="1.8"/>
  <!-- Apex and centre dots -->
  <circle cx="148" cy="34" r="3.5" fill="#094B3C"/>
  <circle cx="148" cy="166" r="3.5" fill="#0B7A62"/>
  <!-- Labels -->
  <text x="135" y="114" font-family="sans-serif" font-size="14" font-weight="800" fill="#0B7A62">h</text>
  <text x="184" y="182" font-family="sans-serif" font-size="14" font-weight="800" fill="#0B7A62" text-anchor="middle">r</text>
  <text x="196" y="96" font-family="sans-serif" font-size="14" font-weight="800" fill="#B45309">l</text>
  <!-- Formula legend -->
  <rect x="242" y="62" width="106" height="96" rx="10" fill="#F1F5F9" stroke="#E2E8F0" stroke-width="1"/>
  <text x="295" y="84" font-family="sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">RIGHT CONE</text>
  <text x="295" y="106" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#B45309" text-anchor="middle">l = √(r² + h²)</text>
  <text x="295" y="126" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#094B3C" text-anchor="middle">CSA = πrl</text>
  <text x="295" y="146" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#0B7A62" text-anchor="middle">V = ⅓πr²h</text>
</svg>
`);
