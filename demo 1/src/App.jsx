import { LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Courses } from './components/Courses.jsx';
import { Specializations } from './components/Specializations.jsx';
import { Facilities } from './components/Facilities.jsx';
import { Career } from './components/Career.jsx';
import { AdmissionForm } from './components/AdmissionForm.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';
import { useScrollAnimation } from './hooks/useScrollAnimation.js';

export function App() {
  const { sectionReveal } = useScrollAnimation();

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="min-h-screen flex flex-col bg-surface text-body">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-navy focus:text-surface focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="flex-1">
            <Hero />
            <About />
            <Courses />
            <Specializations />
            <Facilities />
            <Career />

            <section
              id="admission"
              className="bg-light border-t border-navy/10 py-16 md:py-20 lg:py-24"
            >
              <m.div
                {...sectionReveal}
                className="motion-reveal max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  <div className="lg:col-span-7">
                    <AdmissionForm />
                  </div>
                  <div className="lg:col-span-5">
                    <Contact />
                  </div>
                </div>
              </m.div>
            </section>
          </main>

          <Footer />
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
