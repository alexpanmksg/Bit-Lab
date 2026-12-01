// The tool registry: every tool shown in the sidebar, in order.
// To add a tool, add an entry here and a matching case in App.jsx (see README "Adding a tool").
//
//   id      stable key used in state
//   num     number shown on the tab
//   label   tab text
//   icon    SVG path drawn in a 24×24 box (stroke only)
//   group   'conversion' (orange tabs) or 'data' (green tabs)
//   cap     small caption above the title ("Q 1.6 – 1.10" = the course questions it covers)
//   title   big heading
//   lead    one-line description next to the heading

export const TOOLS = [
  {
    id: 's01',
    num: '01',
    label: 'Base converter',
    icon: 'M4 8h14l-3-3M20 16H6l3 3',
    group: 'conversion',
    cap: '01 / Base converter · Q 1.6 – 1.10',
    title: 'Base Converter',
    lead: 'Decimal, binary, hex or ASCII in. Everything else out. Tap any bit block to flip it.',
  },
  {
    id: 's02',
    num: '02',
    label: 'Missing-bit solver',
    icon: 'M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM12 2v5M12 17v5M2 12h5M17 12h5',
    group: 'conversion',
    cap: '02 / Missing-bit solver · Q 2.1 – 2.4',
    title: 'Missing-Bit Solver',
    lead: 'Use a letter (X, Y) or ? for unknown bits. Add a target and it finds the digits that fit.',
  },
  {
    id: 's03',
    num: '03',
    label: 'ASCII lookup',
    icon: 'M4 20 9 4l5 16M6 14h6M15 20v-6a3 3 0 0 1 6 0v6M15 17h6',
    group: 'conversion',
    cap: '03 / ASCII lookup · Q 3.1 – 3.2',
    title: 'ASCII Lookup',
    lead: 'Decimal code on every character. Lowercase = uppercase + 32.',
  },
  {
    id: 's04',
    num: '04',
    label: 'Storage units',
    icon: 'm12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5',
    group: 'data',
    cap: '04 / Storage units · Q 1.1 – 1.5',
    title: 'Storage Units',
    lead: 'Bits, bytes and their multiples. Switch between ×1024 and ×1000 if your course uses the other.',
  },
  {
    id: 's05',
    num: '05',
    label: 'Download calculator',
    icon: 'M12 3v12m0 0-5-5m5 5 5-5M4 20h16',
    group: 'data',
    cap: '05 / Download calculator · Q 4.1 – 4.5',
    title: 'Download Time',
    lead: 'File size is in MB (bytes), speed is in Mbps (bits). 1 byte = 8 bits.',
  },
];

export const TOOL_GROUPS = [
  { id: 'conversion', title: '1: Number conversion' },
  { id: 'data', title: '2: Data & transfer' },
];
