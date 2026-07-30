import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import Services from './components/Services';
import Stats from './components/Stats';
import About from './components/About';
import Industries from './components/Industries';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <ClientLogos />
      <Services />
      <Stats />
      <About />
      <Industries />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </div>
  );
}
