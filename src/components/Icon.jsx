const paths = {
  form: 'M5 2h10l4 4v16H5zM14 2v6h5M8 12h8m-8 4h6',
  calendar: 'M3 5h18v16H3zM7 2v6m10-6v6M3 10h18m-14 4h2m3 0h2m3 0h1',
  award: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  arrow: 'M4 12h15m-6-6 6 6-6 6', external: 'M5 19 19 5M6 5h13v13',
  down: 'm6 9 6 6 6-6', search: 'M20 20l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
  menu: 'M3 6h18M3 12h18M3 18h18', close: 'm5 5 14 14M19 5 5 19',
  pin: 'M12 22s8-8 8-14a8 8 0 1 0-16 0c0 6 8 14 8 14Zm3-14a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  cap: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v6q6 5 12 0v-6m4-2v8',
  book: 'M12 6Q7 3 2 5v15q6-2 10 1 4-3 10-1V5q-5-2-10 1v15',
  campus: 'm2 8 10-6 10 6H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20',
  play: 'm9 5 10 7-10 7V5Z', globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20m-10-10c-6 6-6 14 0 20 6-6 6-14 0-20Z',
}
export default function Icon({ name, size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

