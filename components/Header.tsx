import React, { useState, useEffect } from 'react';

// Sun and Moon icons
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);


const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'light') {
      return 'light';
    }
    return 'dark'; // default theme
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };


  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-secondary/80 backdrop-blur-sm border-b border-border-color dark:bg-[#161B22]/80 dark:border-[#30363D]' : 'bg-transparent'}`}>
      <div className="container mx-auto flex justify-between items-center p-4 md:px-12">
        <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="text-xl font-bold tracking-wider hover:text-accent transition-colors dark:hover:text-[#58A6FF]">
          NORA
        </a>
        <nav>
          <ul className="flex items-center space-x-4 md:space-x-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-text-secondary hover:text-accent transition-colors font-medium dark:text-[#8B949E] dark:hover:text-[#58A6FF]"
                >
                  {link.name}
                </a>
              </li>
            ))}
             <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="bg-accent text-white dark:text-[#0D1117] font-bold py-2 px-4 rounded-md hover:bg-opacity-80 transition-all dark:bg-[#58A6FF]">
                  Contact
                </a>
              </li>
              <li>
                <button
                  onClick={toggleTheme}
                  className="text-text-secondary hover:text-accent dark:text-[#8B949E] dark:hover:text-[#58A6FF] p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Toggle theme"
                >
                  {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                </button>
              </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;