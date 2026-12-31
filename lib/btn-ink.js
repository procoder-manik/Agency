/* Text on a button filled with a brand colour. The CSS darkens the fill to 82%; whichever of white and near-black reads
   better on that is used (white is already the default in the CSS). */
const light = ([r, g, b]) => [r, g, b].map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
export const btnInk = (hex) => {
  if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return undefined;
  const fill = light([1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) * 0.82));
  const white = 1.05 / (fill + 0.05);
  return white >= 4.5 || white >= (fill + 0.05) / 0.0533 ? undefined : { color: '#07090e', textShadow: 'none' };
};
