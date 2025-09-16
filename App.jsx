import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './components/sections/HomePage';
import BlogPage from './components/sections/BlogPage';
import ShopPage from './components/sections/ShopPage';
import CommunityPage from './components/sections/CommunityPage';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage setActiveSection={setActiveSection} />;
      case 'blog':
        return <BlogPage />;
      case 'shop':
        return <ShopPage />;
      case 'community':
        return <CommunityPage />;
      default:
        return <HomePage setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        {renderActiveSection()}
      </main>
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container-max-width section-padding">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 rounded-full babelitos-gradient flex items-center justify-center">
                  <span className="text-white font-bold">B</span>
                </div>
                <span className="text-2xl font-bold">Babelitos</span>
              </div>
              <p className="text-background/80 mb-4 max-w-md">
                Empowering babies to discover the world through bilingual play. 
                Where language meets learning, and every toy tells a story in multiple languages.
              </p>
              <div className="text-background/60 text-sm">
                © 2024 Babelitos. All rights reserved.
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-background/80">
                <li>
                  <button 
                    onClick={() => setActiveSection('home')}
                    className="hover:text-background transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveSection('blog')}
                    className="hover:text-background transition-colors"
                  >
                    Blog
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveSection('shop')}
                    className="hover:text-background transition-colors"
                  >
                    Shop
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveSection('community')}
                    className="hover:text-background transition-colors"
                  >
                    Community
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-background/80">
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Newsletter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
