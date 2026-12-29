const HEX_COLOR_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const FUNC_COLOR_RE = /^(?:rgb|rgba|hsl|hsla|oklch|lab|lch)\([^)]+\)$/i;

const CSS_NAMED_COLORS = new Set([
  'aliceblue', 'antiquewhite', 'aqua', 'aquamarine', 'azure', 'beige', 'bisque', 'black',
  'blanchedalmond', 'blue', 'blueviolet', 'brown', 'burlywood', 'cadetblue', 'chartreuse',
  'chocolate', 'coral', 'cornflowerblue', 'cornsilk', 'crimson', 'cyan', 'darkblue',
  'darkcyan', 'darkgoldenrod', 'darkgray', 'darkgreen', 'darkgrey', 'darkkhaki',
  'darkmagenta', 'darkolivegreen', 'darkorange', 'darkorchid', 'darkred', 'darksalmon',
  'darkseagreen', 'darkslateblue', 'darkslategray', 'darkslategrey', 'darkturquoise',
  'darkviolet', 'deeppink', 'deepskyblue', 'dimgray', 'dimgrey', 'dodgerblue', 'firebrick',
  'floralwhite', 'forestgreen', 'fuchsia', 'gainsboro', 'ghostwhite', 'gold', 'goldenrod',
  'gray', 'green', 'greenyellow', 'grey', 'honeydew', 'hotpink', 'indianred', 'indigo',
  'ivory', 'khaki', 'lavender', 'lavenderblush', 'lawngreen', 'lemonchiffon', 'lightblue',
  'lightcoral', 'lightcyan', 'lightgoldenrodyellow', 'lightgray', 'lightgreen', 'lightgrey',
  'lightpink', 'lightsalmon', 'lightseagreen', 'lightskyblue', 'lightslategray',
  'lightslategrey', 'lightsteelblue', 'lightyellow', 'lime', 'limegreen', 'linen',
  'magenta', 'maroon', 'mediumaquamarine', 'mediumblue', 'mediumorchid', 'mediumpurple',
  'mediumseagreen', 'mediumslateblue', 'mediumspringgreen', 'mediumturquoise',
  'mediumvioletred', 'midnightblue', 'mintcream', 'mistyrose', 'moccasin', 'navajowhite',
  'navy', 'oldlace', 'olive', 'olivedrab', 'orange', 'orangered', 'orchid', 'palegoldenrod',
  'palegreen', 'paleturquoise', 'palevioletred', 'papayawhip', 'peachpuff', 'peru', 'pink',
  'plum', 'powderblue', 'purple', 'rebeccapurple', 'red', 'rosybrown', 'royalblue',
  'saddlebrown', 'salmon', 'sandybrown', 'seagreen', 'seashell', 'sienna', 'silver',
  'skyblue', 'slateblue', 'slategray', 'slategrey', 'snow', 'springgreen', 'steelblue',
  'tan', 'teal', 'thistle', 'tomato', 'turquoise', 'violet', 'wheat', 'white', 'whitesmoke',
  'yellow', 'yellowgreen',
]);

// Maps localized Arabic & multi-word fashion color names to real CSS hex values.
const LOCALIZED_COLOR_MAP: Record<string, string> = {
  // Arabic color names (normalized without hamza differences)
  'احمر': '#DC2626',
  'ازرق': '#2563EB',
  'زيتي': '#556B2F',
  'اخضر': '#16A34A',
  'اصفر': '#EAB308',
  'ابيض': '#FFFFFF',
  'اسود': '#171717',
  'رمادي': '#6B7280',
  'رصاصي': '#6B7280',
  'وردي': '#F472B6',
  'بينك': '#F472B6',
  'زهري': '#F472B6',
  'كحلي': '#1E3A5F',
  'سماوي': '#38BDF8',
  'لبني': '#7DD3FC',
  'بيج': '#D6C7B2',
  'بني': '#7C4A2D',
  'برتقالي': '#F97316',
  'بنفسجي': '#9333EA',
  'موف': '#A855F7',
  'ارجواني': '#9333EA',
  'كشمير': '#C48B9F',
  'نبيتي': '#7F1D1D',
  'عنابي': '#800020',
  'تركواز': '#14B8A6',
  'ذهبي': '#D4AF37',
  'فضي': '#C0C0C0',
  'اوف وايت': '#FAF6EE',
  'كريمي': '#FFF8E7',
  'منت': '#6EE7B7',
  'فوشيا': '#D946EF',
  'كافيه': '#A67B5B',
  'هافان': '#9C6644',
  'جملي': '#C19A6B',
  'بترولي': '#0F4C5C',
  'سلمون': '#FA8072',
  'مشمشي': '#FDBA74',
  'خوخي': '#FDA4AF',
  'كموني': '#B58900',
  'مسطردة': '#D4A017',
  'مستردة': '#D4A017',
  'فسدقي': '#93C572',
  'فستقي': '#93C572',
  // Common multi-word English fashion names
  'off white': '#FAF6EE',
  'off-white': '#FAF6EE',
  'sky blue': '#38BDF8',
  'baby blue': '#93C5FD',
  'navy blue': '#1E3A5F',
  'royal blue': '#2563EB',
  'dark blue': '#1E3A8A',
  'light blue': '#7DD3FC',
  'olive green': '#556B2F',
  'mint green': '#6EE7B7',
  'baby pink': '#FBCFE8',
  'rose pink': '#F472B6',
  'burgundy': '#800020',
  'cream': '#FFF8E7',
  'camel': '#C19A6B',
  'mustard': '#D4A017',
  'petrol': '#0F4C5C',
  'cashmere': '#C48B9F',
  'mauve': '#C084FC',
  'peach': '#FDA4AF',
};

function normalizeColorKey(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ');
}

/**
 * Resolves a backend color string to a valid CSS color value for rendering
 * circular swatches. Returns `null` when the backend string is a custom
 * non-CSS label so the UI can fall back cleanly without inventing a color.
 */
export function resolveSwatchColor(rawColor: string): string | null {
  const trimmed = rawColor.trim();
  if (!trimmed) return null;

  if (HEX_COLOR_RE.test(trimmed) || FUNC_COLOR_RE.test(trimmed)) {
    return trimmed;
  }

  const compactLower = trimmed.toLowerCase().replace(/\s+/g, '');
  if (CSS_NAMED_COLORS.has(compactLower)) {
    return compactLower;
  }

  const normalized = normalizeColorKey(trimmed);
  if (LOCALIZED_COLOR_MAP[normalized]) {
    return LOCALIZED_COLOR_MAP[normalized];
  }

  return null;
}
