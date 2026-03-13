import React, { useEffect, useState } from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const [shouldRender, setRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) setRender(true);
  }, [isOpen]);

  const onAnimationEnd = () => {
    if (!isOpen) setRender(false);
  };

  if (!shouldRender) return null;

  return (
    <div className="fixed inset-0 z-[60]" id="sidebar">
      <div
        className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm dark:bg-black/60 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        id="sidebarOverlay"
        onClick={onClose}
      ></div>
      <nav
        className={`absolute right-0 top-0 bottom-0 w-[280px] bg-white shadow-2xl overflow-y-auto p-6 transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'} dark:bg-slate-900 dark:border-l dark:border-slate-800`}
        id="sidebarContent"
        onTransitionEnd={onAnimationEnd}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">Documentation</h2>
          <button
            id="closeMenu"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        {/* Nav Sections */}
        <div className="space-y-8">
          <div>
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Authentication</h3>
            <ul className="space-y-3">
              <li><a href="#endpoint-post-auth" onClick={onClose} className="flex items-center text-brand-600 font-semibold text-sm dark:text-brand-400">Login User</a></li>
              <li><a href="#" onClick={onClose} className="flex items-center text-slate-600 hover:text-brand-600 text-sm transition-colors dark:text-slate-400 dark:hover:text-brand-400">Refresh Token</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Users</h3>
            <ul className="space-y-3">
              <li><a href="#endpoint-get-user" onClick={onClose} className="flex items-center text-slate-600 hover:text-brand-600 text-sm transition-colors dark:text-slate-400 dark:hover:text-brand-400">Get Profile</a></li>
              <li><a href="#" onClick={onClose} className="flex items-center text-slate-600 hover:text-brand-600 text-sm transition-colors dark:text-slate-400 dark:hover:text-brand-400">Update User</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Components</h3>
            <ul className="space-y-3">
              <li><a href="#alerts" onClick={onClose} className="flex items-center text-slate-600 hover:text-brand-600 text-sm transition-colors dark:text-slate-400 dark:hover:text-brand-400">Alerts</a></li>
              <li><a href="#errors" onClick={onClose} className="flex items-center text-slate-600 hover:text-brand-600 text-sm transition-colors dark:text-slate-400 dark:hover:text-brand-400">Error Codes</a></li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};