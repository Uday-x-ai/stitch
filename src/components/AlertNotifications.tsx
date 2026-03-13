import React from 'react';

interface AlertProps {
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

export const AlertNotifications: React.FC<{ alerts: AlertProps[] }> = ({ alerts }) => {
  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'success': return { bg: 'bg-emerald-50', border: 'border-emerald-100', text: 'text-emerald-800', darkBg: 'dark:bg-emerald-950/20', darkBorder: 'dark:border-emerald-900/50', darkText: 'dark:text-emerald-400', icon: 'check_circle' };
      case 'info': return { bg: 'bg-brand-50', border: 'border-brand-100', text: 'text-brand-800', darkBg: 'dark:bg-brand-950/20', darkBorder: 'dark:border-brand-900/50', darkText: 'dark:text-brand-400', icon: 'info' };
      case 'warning': return { bg: 'bg-amber-50', border: 'border-amber-100', text: 'text-amber-800', darkBg: 'dark:bg-amber-950/20', darkBorder: 'dark:border-amber-900/50', darkText: 'dark:text-amber-400', icon: 'warning' };
      case 'error': return { bg: 'bg-rose-50', border: 'border-rose-100', text: 'text-rose-800', darkBg: 'dark:bg-rose-950/20', darkBorder: 'dark:border-rose-900/50', darkText: 'dark:text-rose-400', icon: 'error' };
      default: return { bg: 'bg-slate-50', border: 'border-slate-100', text: 'text-slate-800', darkBg: 'dark:bg-slate-950/20', darkBorder: 'dark:border-slate-900/50', darkText: 'dark:text-slate-400', icon: 'info' };
    }
  };

  return (
    <section className="scroll-mt-20" id="alerts">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Alert Notifications</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">Global response and status indicators used across the platform.</p>
      </div>
      <div className="space-y-3">
        {alerts.map((alert, index) => {
          const styles = getAlertStyles(alert.type);
          return (
            <div key={index} className={`flex items-start gap-3 p-4 rounded-xl border ${styles.bg} ${styles.border} ${styles.text} ${styles.darkBg} ${styles.darkBorder} ${styles.darkText}`}>
              <span className="material-symbols-outlined mt-0.5">{styles.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-bold">{alert.title}</p>
                <p className="text-xs mt-0.5 opacity-90">{alert.message}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};