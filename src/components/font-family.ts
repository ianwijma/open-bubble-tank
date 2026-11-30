/**
 * Layout data names fonts by neutral identifier. No font file is shipped for
 * the `display-*` identifiers, so the browser always rendered them with its
 * default (serif) face; keep exactly that look. Other names pass through.
 */
const DISPLAY_FONTS = new Set([
  'display-condensed',
  'display-round-small',
  'display-round',
  'display-heavy',
]);

export const cssFontFamily = (font?: string) => (font && DISPLAY_FONTS.has(font) ? 'serif' : font);
