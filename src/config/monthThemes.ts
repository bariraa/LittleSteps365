export type MonthTheme = {
  month: number;
  name: string;
  theme: string;
  accent: string;
  accentSoft: string;
  doorOpen: string;
  doorFrame: string;
  doorPanel: string;
  skyFrom: string;
  skyTo: string;
  motif: MotifId;
};

export type MotifId =
  | 'snow'
  | 'hearts'
  | 'flowers'
  | 'blossoms'
  | 'strawberry'
  | 'beach'
  | 'sunflower'
  | 'clouds'
  | 'autumn'
  | 'pumpkin'
  | 'rain'
  | 'christmas';

export const MONTH_THEMES: MonthTheme[] = [
  {
    month: 1,
    name: 'January',
    theme: 'Snowy Winter',
    accent: '#7EB6D9',
    accentSoft: '#E8F4FC',
    doorOpen: '#A8D4F0',
    doorFrame: '#5A9BC4',
    doorPanel: '#C5E4F7',
    skyFrom: '#F0F7FC',
    skyTo: '#D4EAF8',
    motif: 'snow',
  },
  {
    month: 2,
    name: 'February',
    theme: "Valentine's Garden",
    accent: '#E8A0B8',
    accentSoft: '#FCE8F0',
    doorOpen: '#F2B8CB',
    doorFrame: '#D47A98',
    doorPanel: '#F9D0DC',
    skyFrom: '#FFF5F8',
    skyTo: '#FCE0EB',
    motif: 'hearts',
  },
  {
    month: 3,
    name: 'March',
    theme: 'Spring Flowers',
    accent: '#B8D4A8',
    accentSoft: '#F0F8EB',
    doorOpen: '#C8E0B8',
    doorFrame: '#8FB87A',
    doorPanel: '#DCECCE',
    skyFrom: '#F7FCF3',
    skyTo: '#E4F2D8',
    motif: 'flowers',
  },
  {
    month: 4,
    name: 'April',
    theme: 'Cherry Blossoms',
    accent: '#F0B0C8',
    accentSoft: '#FFF0F5',
    doorOpen: '#F5C4D6',
    doorFrame: '#D88AA8',
    doorPanel: '#FAD8E4',
    skyFrom: '#FFF8FB',
    skyTo: '#FFE4EE',
    motif: 'blossoms',
  },
  {
    month: 5,
    name: 'May',
    theme: 'Strawberry Picnic',
    accent: '#F08090',
    accentSoft: '#FFE8EC',
    doorOpen: '#F4A0AC',
    doorFrame: '#D86070',
    doorPanel: '#F8C0C8',
    skyFrom: '#FFF6F4',
    skyTo: '#FFE0E4',
    motif: 'strawberry',
  },
  {
    month: 6,
    name: 'June',
    theme: 'Summer Beach',
    accent: '#7EC8D8',
    accentSoft: '#E8F6FA',
    doorOpen: '#A0D8E4',
    doorFrame: '#5AA8BC',
    doorPanel: '#C0E8F0',
    skyFrom: '#F5FBFD',
    skyTo: '#D8F0F6',
    motif: 'beach',
  },
  {
    month: 7,
    name: 'July',
    theme: 'Sunflower Fields',
    accent: '#F0D060',
    accentSoft: '#FFF8E0',
    doorOpen: '#F5DC80',
    doorFrame: '#D4B040',
    doorPanel: '#F8E8A0',
    skyFrom: '#FFFCF0',
    skyTo: '#FFF0C8',
    motif: 'sunflower',
  },
  {
    month: 8,
    name: 'August',
    theme: 'Dreamy Clouds',
    accent: '#C0B0E0',
    accentSoft: '#F4F0FC',
    doorOpen: '#D4C8EC',
    doorFrame: '#A090C8',
    doorPanel: '#E4DCF4',
    skyFrom: '#FAF8FF',
    skyTo: '#E8E0F8',
    motif: 'clouds',
  },
  {
    month: 9,
    name: 'September',
    theme: 'Autumn Garden',
    accent: '#E8A878',
    accentSoft: '#FFF0E4',
    doorOpen: '#F0C098',
    doorFrame: '#D08858',
    doorPanel: '#F5D4B0',
    skyFrom: '#FFF8F2',
    skyTo: '#FFE8D4',
    motif: 'autumn',
  },
  {
    month: 10,
    name: 'October',
    theme: 'Pumpkin Cottage',
    accent: '#E89060',
    accentSoft: '#FFECE0',
    doorOpen: '#F0A878',
    doorFrame: '#C87040',
    doorPanel: '#F5C4A0',
    skyFrom: '#FFF6F0',
    skyTo: '#FFE0CC',
    motif: 'pumpkin',
  },
  {
    month: 11,
    name: 'November',
    theme: 'Cozy Rainy Days',
    accent: '#90A8C8',
    accentSoft: '#E8EEF4',
    doorOpen: '#A8BCD4',
    doorFrame: '#7088A8',
    doorPanel: '#C4D4E4',
    skyFrom: '#F4F6F9',
    skyTo: '#DCE4EE',
    motif: 'rain',
  },
  {
    month: 12,
    name: 'December',
    theme: 'Christmas Wonderland',
    accent: '#E07080',
    accentSoft: '#FFE8EC',
    doorOpen: '#88C898',
    doorFrame: '#C05060',
    doorPanel: '#A8D8B4',
    skyFrom: '#FFF5F6',
    skyTo: '#E8F4EC',
    motif: 'christmas',
  },
];

export function getMonthTheme(month: number): MonthTheme {
  const theme = MONTH_THEMES.find((t) => t.month === month);
  if (!theme) throw new Error(`Invalid month: ${month}`);
  return theme;
}
