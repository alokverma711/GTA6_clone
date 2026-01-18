import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Lenis from 'lenis';

import NavBar from './sections/NavBar';
import Hero from './sections/Hero';
import FirstVideo from './sections/FirstVideo';
import Jason from './sections/Jason';
import SecondVideo from './sections/SecondVideo';
import Lucia from './sections/Lucia';
import PostCard from './sections/PostCard';
import Final from './sections/Final';
import Outro from './sections/Outro';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    ScrollTrigger.config({ limitCallbacks: true });

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      autoRaf: false,
    });

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop: () => lenis.scroll,
      scrollHeight: () => document.documentElement.scrollHeight,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      ScrollTrigger.scrollerProxy(document.documentElement, {});
    };
  }, []);

  return (
    <main>
      <NavBar />
      <Hero />

      <FirstVideo />
      <Jason />

      <SecondVideo />
      <Lucia />

      <PostCard />
      <Final />
      <Outro />

      <footer
        id="section-5"
        className="relative z-[60] w-full px-6 py-6 text-white"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-5 text-2xl">
            <a
              target="_blank"
              rel="noreferrer"
              href="https://github.com/alokverma711"
              aria-label="GitHub: alokverma711"
              className="opacity-90 hover:opacity-100 transition"
            >
              <i className="ri-github-fill" />
            </a>
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.linkedin.com/in/alok-verma-5253b3330/"
              aria-label="LinkedIn: alok-verma-5253b3330"
              className="opacity-90 hover:opacity-100 transition"
            >
              <i className="ri-linkedin-fill" />
            </a>
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.instagram.com/a1ok_verma/?hl=en"
              aria-label="Instagram: a1ok_verma"
              className="opacity-90 hover:opacity-100 transition"
            >
              <i className="ri-instagram-line" />
            </a>
          </div>

          <div className="text-sm text-white/70">© 2026 Alok Verma</div>
        </div>
      </footer>
    </main>
  )
}

export default App

