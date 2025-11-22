import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Engagements } from './components/Engagements';
import { ChatBot } from './components/ChatBot';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-brand-200 selection:text-brand-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Engagements />
        <ChatBot />
      </main>
      <Footer />
    </div>
  );
}

export default App;
