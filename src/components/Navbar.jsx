// components/Navbar.jsx - Updated
import React from 'react';

const Navbar = ({ isDarkMode, toggleTheme, toggleMobileMenu, isMobileMenuOpen, onNewChat }) => {
  return (
    <>
      {/* NAV WRAPPER */}
      <div className="w-full flex justify-center mt-4 px-3">
        {/* NAV BAR */}
        <nav
          id="navBar"
          className={`border rounded-full shadow-lg w-full max-w-5xl px-6 py-3 flex items-center justify-between ${
            isDarkMode ? `bg-black border-black/30` : `bg-white border-white/30`
          }`}
        >
          {/* LOGO */}
          <div className={`text-xl font-bold tracking-wide ${
            isDarkMode ? `text-white` :`text-black`
          }` }>Lumina</div>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className={`font-medium hover:opacity-60 transition ${ isDarkMode ? `text-white` :`text-black` }`}>Home</a>
            <a href="#" className={`font-medium hover:opacity-60 transition ${ isDarkMode ? `text-white` : `text-black`}`}>Docs</a>
            <a href="#" className={`font-medium hover:opacity-60 transition ${ isDarkMode ?`text-white` : `text-black`}`}>About</a>

            {/* New Chat Button */}
            <button
              onClick={onNewChat}
              className={`new-chat-btn px-4 py-2 rounded-full border transition ${
                isDarkMode 
                  ? 'border-white/20 hover:bg-white/10 text-white' 
                  : 'border-black/20 hover:bg-black/10 bg-white/80 text-black'
              }`}
            >
              New Chat
            </button>
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`theme-btn p-3 rounded-full border transition ${
                isDarkMode 
                  ? 'border-white/20 hover:bg-white/10 text-white' 
                  : 'border-black/20 hover:bg-black/10 bg-white/80 text-black'
              }`}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? (
                // Sun icon for light mode
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" 
                  />
                </svg>
              ) : (
                // Moon icon for dark mode
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" 
                  />
                </svg>
              )}
            </button>
          </div>

          {/* BURGER MENU (mobile) */}
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden flex flex-col gap-1 transition-all duration-300"
          >
            <span className={`burger-line w-6 h-[3px] rounded transition-all ${
              isDarkMode ? 'bg-white' : 'bg-black'
            }`}></span>
            <span className={`burger-line w-6 h-[3px] rounded transition-all ${
              isDarkMode ? 'bg-white' : 'bg-black'
            }`}></span>
            <span className={`burger-line w-6 h-[3px] rounded transition-all ${
              isDarkMode ? 'bg-white' : 'bg-black'
            }`}></span>
          </button>
        </nav>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      <div 
        className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden mt-3 w-full px-4`}
      >
        <div
          id="mobileMenuContent"
          className={`glass border rounded-2xl p-4 w-full max-w-5xl mx-auto shadow ${
            isDarkMode ? `border-black/30` : `border-white/30`
          }`}
          >
            <a href="#" className={`block py-2 font-medium ${ isDarkMode ?`text-white` : `text-black`}`}>Home</a>
            <a href="#" className={`block py-2 font-medium ${ isDarkMode ? `text-white` :`text-black` }`}>Docs</a>
            <a href="#" className={`block py-2 font-medium ${ isDarkMode ? `text-white` : `text-black`}`}>About</a>

          {/* New Chat Button in Mobile Menu */}
          <button
            onClick={() => {
              onNewChat();
              toggleMobileMenu();
            }}
            className={`new-chat-btn w-full mt-3 px-4 py-2 rounded-full border transition ${
              isDarkMode 
                ? 'border-white/20 hover:bg-white/10 bg-black/80 text-white' 
                : 'border-black/20 hover:bg-black/10 bg-white/80 text-black'
            }`}
          >
            New Chat
          </button>

          {/* Theme Toggle in Mobile Menu */}
          <button
            onClick={() => {
              toggleTheme();
              toggleMobileMenu();
            }}
            className={`theme-btn w-full mt-3 px-4 py-2 rounded-full border transition flex items-center justify-center gap-2 ${
              isDarkMode 
                ? 'border-white/20 hover:bg-white/10 text-white' 
                : 'border-black/20 hover:bg-black/10 bg-white/80 text-black'
            }`}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? (
              // Sun icon with text for mobile
              <>
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" 
                  />
                </svg>
                <span>Light Mode</span>
              </>
            ) : (
              // Moon icon with text for mobile
              <>
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" 
                  />
                </svg>
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;