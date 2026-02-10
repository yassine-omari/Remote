"use client";
import React from 'react'
import Hero from './components/sections/Hero';
import FeaturesSmall from "./components/sections/FeaturesSmall";
import Featuresbig from "./components/sections/Featuresbig";
import Integrations from './components/sections/Integrations';
import FeaturesDetail from './components/sections/FeaturesDetail';
import Links from './components/sections/Links';
import Features from './components/sections/Features';  
import Banner from './components/sections/Banner';
import Footer from './components/sections/Footer';
const page = () => {
  return (
    <main className="relative w-full overflow-hidden space-y-[120px]">
      <Hero />
      <FeaturesSmall />
      <Featuresbig />
      <Integrations />
      <FeaturesDetail />
      <Links />
      <Features />  
      <Banner />
      <Footer />
    </main>


  )
}

export default page
