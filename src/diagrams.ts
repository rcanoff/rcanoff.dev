// Negative delays stagger packets without a blank first frame.
function packet(path: string, delay: number, duration: number) {
  return `<g class="packet" style="offset-path: path('${path}'); animation-delay: -${delay}s; animation-duration: ${duration}s">
    <circle r="8" opacity=".15"/><circle r="3"/>
  </g>`;
}

const branches = [
  'M234 90C292 90 282 30 330 30H340',
  'M234 90H340',
  'M234 90C292 90 282 150 330 150H340',
];

export const bridge = `
  <path d="M60 90H166 ${branches.join(' ')}"/>
  <g class="chip">
    <rect x="20" y="74" width="40" height="32" rx="8"/>
    <rect x="166" y="56" width="68" height="68" rx="17"/>
    <rect x="340" y="12" width="36" height="36" rx="9"/>
    <rect x="340" y="72" width="36" height="36" rx="9"/>
    <rect x="340" y="132" width="36" height="36" rx="9"/>
  </g>
  <path d="M31 84l6 6-6 6M41 96h8 M181 102V78M219 102V78M181 99Q200 67 219 99M181 94h38"/>
  <path d="M350 25h16m-16 5h16m-16 5h10 M349 84h18v13h-18zm0 0 9 7 9-7 M350 144h16v14h-16zm0 5h16m-12-7v4m8-4v4"/>
  ${packet('M60 90H166', 0, 4.4)}
  ${branches.map((path, i) => packet(path, 2.93 - i * 0.13, 4.4)).join('')}`;

export const peers = `
  <path d="M60 106Q200 -58 340 106" stroke-dasharray="4 6" opacity=".8"/>
  <rect class="chip" x="192" y="16" width="16" height="16" rx="4"/>
  <path d="M60 106H340"/>
  <g class="chip">
    <circle cx="60" cy="106" r="30"/><circle cx="340" cy="106" r="30"/>
    <rect x="177" y="83" width="46" height="46" rx="13"/>
  </g>
  <path d="M190 103h20v15h-20zm4 0v-5a6 6 0 0 1 12 0v5m-6 6v3 M135 100l6 6-6 6m130-12-6 6 6 6"/>
  <g fill="currentColor"><circle cx="60" cy="106" r="8"/><circle cx="340" cy="106" r="8"/></g>
  <g opacity=".4"><circle cx="60" cy="106" r="40"/><circle cx="340" cy="106" r="40"/></g>
  ${packet('M90 106H177', 0, 5.6)}
  ${packet('M223 106H310', 4.1, 5.6)}
  ${packet('M310 106H223', 2.8, 5.6)}
  ${packet('M177 106H90', 1.3, 5.6)}`;
