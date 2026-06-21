interface LogoItem {
  name: string;
  src: string;
  gradient: string;
}

const LOGOS: LogoItem[] = [
  {
    name: 'Procure',
    src: 'https://svgl.app/library/procure.svg',
    gradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', // Blue
  },
  {
    name: 'Shopify',
    src: 'https://svgl.app/library/shopify.svg',
    gradient: 'linear-gradient(135deg, #fef9c3 0%, #fef08a 100%)', // Yellow
  },
  {
    name: 'Blender',
    src: 'https://svgl.app/library/blender.svg',
    gradient: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', // Blue
  },
  {
    name: 'Figma',
    src: 'https://svgl.app/library/figma.svg',
    gradient: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)', // Purple
  },
  {
    name: 'Spotify',
    src: 'https://svgl.app/library/spotify.svg',
    gradient: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)', // Pink/Red
  },
  {
    name: 'Lottielab',
    src: 'https://svgl.app/library/lottielab.svg',
    gradient: 'linear-gradient(135deg, #fefce8 0%, #d9f99d 100%)', // Yellow/Green
  },
  {
    name: 'Google Cloud',
    src: 'https://svgl.app/library/google-cloud.svg',
    gradient: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)', // Light Blue
  },
  {
    name: 'Bing',
    src: 'https://svgl.app/library/bing.svg',
    gradient: 'linear-gradient(135deg, #e0f7fa 0%, #ccfbf1 100%)', // Cyan/Teal
  },
];

// Duplicate the list to ensure a seamless infinite scroll loop
const MARQUEE_LOGOS = [...LOGOS, ...LOGOS];

export default function MarqueeScroller() {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto mt-10 overflow-hidden py-4 select-none mask-gradient">
      <div className="animate-marquee flex gap-6 w-max">
        {MARQUEE_LOGOS.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="group relative h-24 w-40 shrink-0 flex items-center justify-center rounded-full bg-white border border-slate-200/60 shadow-sm hover:border-slate-300 transition-all overflow-hidden"
          >
            {/* Hover gradient background layer */}
            <div
              className="absolute inset-0 transition-all duration-500 ease-out transform scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 z-0"
              style={{ background: logo.gradient }}
            />

            {/* Brand Logo SVG */}
            <img
              src={logo.src}
              alt={`${logo.name} logo`}
              className="relative z-10 max-h-8 max-w-[65%] object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert pointer-events-none"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
