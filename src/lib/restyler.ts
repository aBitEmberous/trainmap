export interface ComponentProps {
  restyle?: { [key: string]: string };
}

type Styles = { [key: string]: string };

export function Restyle(styles: Styles, restyles?: Styles) {
  if (!restyles) return styles;
  const newStyles: Styles = JSON.parse(JSON.stringify(styles));
  for (const style in styles) {
    if (restyles[style]) {
      newStyles[style] = restyles[style];
    }
  }
  return newStyles;
}
