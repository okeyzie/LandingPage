import HeroSection from './components/HeroSection';
import MarqueeScroller from './components/MarqueeScroller';

function App() {
  return (
    <main className="min-h-screen w-full flex flex-col justify-start items-center px-4 py-10 md:py-16 bg-[#f9fafb]">
      <div className="w-full max-w-[1400px] flex flex-col gap-2">
        <HeroSection />
        <MarqueeScroller />
      </div>
    </main>
  );
}

export default App;
