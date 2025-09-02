import React, { useState, useEffect } from 'react';
import { Menu, X, Brain } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#education', label: 'Education' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleNavigation = (href) => {
    if (location.pathname === '/') {
      // On homepage, scroll to section
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // On other pages, navigate to homepage with hash
      navigate(`/${href}`);
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm border-[color:var(--ai-cyan)]/20' : 'bg-transparent border-transparent'
    }`}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <div className={`flex items-center gap-2 transition-colors duration-300 ${isScrolled ? 'text-slate-800' : 'text-white'}`}>
              <Brain size={24} className={isScrolled ? 'text-[color:var(--ai-cyan)]' : 'text-[color:var(--ai-cyan)]/80'} />
              <h1 className="text-xl font-bold">
                <Link to="/" className="hover:text-[color:var(--ai-cyan)] transition-colors duration-200">Shammas Javed</Link>
              </h1>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavigation(item.href)}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-300 hover:text-cyan-500 ${
                    isScrolled ? 'text-slate-700' : 'text-white hover:text-cyan-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md transition-colors duration-300 border ${
                isScrolled ? 'text-slate-700 hover:bg-slate-100 border-slate-200' : 'text-white hover:bg-cyan-500/20 border-white/20 hover:border-cyan-400/50'
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-sm rounded-b-lg shadow-lg border-x border-b border-cyan-200/30">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavigation(item.href)}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-md transition-colors duration-200"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
