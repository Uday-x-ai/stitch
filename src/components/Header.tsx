import React from 'react';

interface HeaderProps {
  onToggleMenu: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMenu, isDarkMode, onToggleTheme }) => {
  return (
    <header className="sticky-header bg-white/80 border-b border-slate-200 px-4 py-3 dark:bg-slate-900/80 dark:border-slate-800">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/20">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-800 dark:text-white hidden xs:block">Nexus</span>
        </div>
        {/* Mobile Search Bar */}
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          <input
            type="text"
            className="w-full pl-9 pr-3 py-1.5 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-brand-500 transition-all placeholder-slate-400 dark:bg-slate-800 dark:text-slate-200 dark:placeholder-slate-500"
            placeholder="Search..."
            data-purpose="search-input"
          />
        </div>
        <div className="flex items-center gap-1">
          {/* Theme Toggle */}
          <button
            id="themeToggle"
            onClick={onToggleTheme}
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
          >
            {isDarkMode ? (
              <span className="material-symbols-outlined block">light_mode</span>
            ) : (
              <span className="material-symbols-outlined block">dark_mode</span>
            )}
          </button>
          {/* Mobile Menu Toggle */}
          <button
            id="menuToggle"
            onClick={onToggleMenu}
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};