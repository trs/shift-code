export const SHIFT_URL = 'https://shift.gearboxsoftware.com';

export const FETCH_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36';

// SHiFT responds with 403 Forbidden to node-fetch's default accept header (*/*)
export const FETCH_ACCEPT = 'text/html, */*;q=0.8';

export const SHIFT_SERVICE = [
  'steam',
  'xboxlive',
  'psn',
  'epic',
  'stadia',
  'nintendo'
] as const;

export const SERVICE_CODE = [
  'steam',
  'xbox',
  'psn',
  'epic',
  'stadia',
  'nintendo'
] as const;

export const SHIFT_TITLE = [
  'mopane',   // Borderlands 1
  'willow2',  // Borderlands 2
  'cork',     // Borderlands: The Pre-Sequel
  'oak',      // Borderlands 3
  'oak2',     // Borderlands 4
  'swan',     // Godfall
  'daffodil', // Tiny Tina's Wonderlands
  'cypress2'  // New Tales from the Borderlands
] as const;

export const GAME_CODE = [
  'bl1',
  'bl2',
  'tps',
  'bl3',
  'bl4',
  'gf',
  'ttw',
  'ntb'
] as const;
