import React from 'react';

interface ErrorCode {
  code: number;
  title: string;
  description: string;
}

export const ErrorCodes: React.FC<{ errors: ErrorCode[] }> = ({ errors }) => {
  const getErrorCodeStyles = (code: number) => {
    switch (code) {
      case 400: return 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400';
      case 401: return 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400';
      case 404: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  return (
    <section className="scroll-mt-20 pt-12 border-t border-slate-200 dark:border-slate-800" id="errors">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Error Codes</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Nexus API uses standard HTTP response codes to indicate the success or failure of an API request.</p>

      <div className="grid grid-cols-1 gap-3">
        {errors.map((error, index) => (
          <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
            <div className={`px-2 py-1 text-xs font-bold rounded ${getErrorCodeStyles(error.code)}`}>
              {error.code}
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">{error.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{error.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};