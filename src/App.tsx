/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Trust from './components/Trust';
import Doctor from './components/Doctor';
import Appointment from './components/Appointment';
import FooterCTA from './components/FooterCTA';
import FloatingElements from './components/FloatingElements';
import ParticleBackground from './components/ParticleBackground';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import MapSection from './components/MapSection';

export default function App() {
  return (
    <main className="relative bg-black min-h-screen font-sans selection:bg-cyan-500/30 selection:text-white">
      <FloatingElements />
      <ParticleBackground />
      <Hero />
      <Trust />
      <BeforeAfter />
      <Services />
      <Doctor />
      <Gallery />
      <Appointment />
      <Testimonials />
      <MapSection />
      <FooterCTA />
    </main>
  );
}

