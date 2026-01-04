import React from 'react';
import Hero from './components/Hero';
import InfoCards from './components/InfoCards'; // Sección negra con white glow
import Multimedia from './components/Multimedia';
import Footer from './components/Footer';
import NavBar from './components/Navbar';

function PaginaPrincipal() {
  return (
    <main>
      <NavBar />
      <Hero />
      <InfoCards />
      <Multimedia />
      <Footer />
    </main>
  );
}

export default PaginaPrincipal;