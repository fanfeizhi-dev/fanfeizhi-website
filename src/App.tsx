/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import About from './components/About';
import Footer from './components/Footer';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'about'>('home');

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-action-blue selection:text-white">
      <Navigation currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-grow flex justify-center px-6 lg:px-12 py-12 lg:py-20">
        <div className="w-full max-w-5xl">
          {currentView === 'home' ? <Home setCurrentView={setCurrentView} /> : <About />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
