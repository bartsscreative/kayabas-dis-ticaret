type IconName = 'arrow' | 'down' | 'up' | 'menu' | 'close' | 'plus' | 'minus' | 'left' | 'right' | 'reset' | 'globe';

const paths: Record<IconName, string> = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', down: 'M12 4v15m-6-6 6 6 6-6', up: 'M12 20V5m-6 6 6-6 6 6',
  menu: 'M3 8h18M3 16h18', close: 'm5 5 14 14M19 5 5 19',
  plus: 'M5 12h14m-7-7v14', minus: 'M5 12h14',
  left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7',
  reset: 'M4 11a8 8 0 1 1 2 7m-2-7V5m0 6h6',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z',
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
