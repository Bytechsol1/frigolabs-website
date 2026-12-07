// The Frigo Flow logo, from the brand artwork in public/logo.jpg. It is served as two
// transparent PNGs in public/brand/: the original colours (navy "FRIGO") for light
// backgrounds, and a white "FRIGO" version for dark backgrounds.
const LOGO_WIDTH = 640;
const LOGO_HEIGHT = 155;

/** tone="dark" is the original logo, for light backgrounds; tone="light" is for dark backgrounds. */
export function Logo({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const src = tone === 'light' ? '/brand/frigo-flow-logo-on-dark.png' : '/brand/frigo-flow-logo-on-light.png';
  return <img className={`logo ${className}`.trim()} src={src} alt="Frigo Flow" width={LOGO_WIDTH} height={LOGO_HEIGHT} />;
}
