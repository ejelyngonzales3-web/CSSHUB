import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import WhatIsComputer from './components/WhatIsComputer';
import HistorySection from './components/HistorySection';
import ClassificationSection from './components/ClassificationSection';
import PeripheralsSection from './components/PeripheralsSection';
import PortsSection from './components/PortsSection';
import PowerSupplySection from './components/PowerSupplySection';
import MotherboardSection from './components/MotherboardSection';
import QuizSection from './components/QuizSection';
export default function Home() {
  return (
    <div className="bg-[#050510] min-h-screen font-poppins">
      <NavBar />
      <HeroSection />
      <WhatIsComputer />
      <HistorySection />
      <ClassificationSection />
      <PeripheralsSection />
      <PortsSection />
      <PowerSupplySection />
      <MotherboardSection />
      <QuizSection />
      {/* Footer */}
      <footer className="relative py-12 border-t border-sky-900/30" style={{ background: '#030308' }}>
        <div
          className="absolute top-0 left-0 w-full h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #0ea5e9, transparent)' }}
        />
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="https://public.readdy.ai/ai/img_res/632fd7b3-1dc4-47e3-b962-84cf1df804e8.png"
              alt="CSS Logo"
              className="h-10 w-10 object-contain rounded-lg"
              style={{ filter: 'drop-shadow(0 0 6px #38bdf8)' }}
            />
            <div>
              <p className="font-orbitron font-bold text-white text-base tracking-widest">
                CSS<span className="text-sky-400">HUB</span>
              </p>
              <p className="text-gray-600 text-xs font-roboto">Computer System Servicing — TLE 9</p>
            </div>
          </div>
          <p className="text-gray-600 font-roboto text-sm text-center">
            &copy; 2026 Computer System Servicing. All rights reserved.
          </p>
          <div className="flex gap-2">
            {['#css', '#computer', '#history', '#quiz'].map((href) => (
              <a
                key={href}
                href={href}
                className="px-3 py-1.5 rounded-lg border border-gray-800 text-gray-500 text-xs font-poppins hover:border-sky-700 hover:text-sky-400 transition-all duration-200"
              >
                {href.replace('#', '').charAt(0).toUpperCase() + href.replace('#', '').slice(1)}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

