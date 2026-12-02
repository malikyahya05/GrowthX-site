import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WhoThisIsFor from './components/WhoThisIsFor';
import WhatWeBuild from './components/WhatWeBuild';
import Process from './components/Process';
import Proof from './components/Proof';
import WhyGrowthX from './components/WhyGrowthX';
import CTASection from './components/CTASection';
import GetInTouch from './components/GetInTouch';
import Footer from './components/Footer';
import AudienceCards from './components/AudienceCards';
import SEO from './components/SEO';
import ScrollToTop from './components/ScrollToTop';
import NichePage from './components/NichePage';
import { realEstateData, clinicsData } from './data/nichePages';
import { useScrollReveal } from './hooks/useScrollReveal';
import { SITE_URL } from './config';

function HomePage() {
  useScrollReveal();
  return (
    <>
      <SEO
        title="GrowthX — Ads, Landing Pages & Follow-Up Systems"
        description="GrowthX builds ads, landing pages and follow-up systems for real-estate teams and aesthetic clinics. Give every enquiry a clear next step."
        path="/"
      />
      <Hero />
      <AudienceCards />
      <WhoThisIsFor />
      <WhatWeBuild />
      <Process />
      <Proof />
      <WhyGrowthX />
      <CTASection />
      <GetInTouch />
    </>
  );
}

function RealEstatePage() {
  useScrollReveal();
  return <NichePage data={realEstateData} />;
}

function ClinicsPage() {
  useScrollReveal();
  return <NichePage data={clinicsData} />;
}

function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found — GrowthX" description="The page you are looking for does not exist." path="/404" />
      <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">404</h1>
          <p className="text-xl text-zinc-400 mb-8">This page doesn't exist.</p>
          <a href="/" className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300">
            Back to Home
          </a>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <ScrollToTop />
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/real-estate" element={<RealEstatePage />} />
        <Route path="/clinics" element={<ClinicsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  );
}
