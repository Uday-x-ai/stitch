import React, { useState } from 'react';

interface Parameter {
  field: string;
  type: string;
  description: string;
}

interface LiveTestingProps {
  buttonText?: string;
  children?: React.ReactNode;
}

export const LiveTesting: React.FC<LiveTestingProps> = ({ buttonText = 'Send Request', children }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRequest = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 1500);
    }, 800);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-6 shadow-sm dark:bg-slate-900 dark:border-slate-800" data-purpose="try-it-out">
      <div className="bg-slate-50/80 px-4 py-3 border-b border-slate-200 flex justify-between items-center dark:bg-slate-800/50 dark:border-slate-800">
        <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">Live Testing</h4>
        <span className="text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold dark:bg-brand-900/30 dark:text-brand-400">Interactive</span>
      </div>
      <div className="p-4 space-y-4">
        {children}
        <button
          onClick={handleRequest}
          disabled={loading || success}
          className={`w-full text-white py-3 rounded-xl font-bold text-sm shadow-lg transition-all active:scale-[0.98] ${
            success ? 'bg-emerald-500' : 'bg-brand-600 hover:bg-brand-700 shadow-brand-500/25'
          } ${loading ? 'opacity-75' : ''}`}
        >
          {loading ? 'Sending...' : success ? 'Success!' : buttonText}
        </button>
      </div>
    </div>
  );
};

interface EndpointSectionProps {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  title: string;
  description: string;
  parameters?: Parameter[];
  children?: React.ReactNode;
}

export const EndpointSection: React.FC<EndpointSectionProps> = ({ id, method, path, title, description, parameters, children }) => {
  const getMethodColor = () => {
    switch (method) {
      case 'GET': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400';
      case 'POST': return 'bg-brand-100 text-brand-700 dark:bg-brand-950/50 dark:text-brand-400';
      case 'PUT': return 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400';
      case 'DELETE': return 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  return (
    <section className="scroll-mt-20" id={id}>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider ${getMethodColor()}`}>
            {method}
          </span>
          <code className="text-sm text-slate-400 font-medium">{path}</code>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight dark:text-white">{title}</h1>
        <p className="mt-2 text-slate-600 text-sm leading-relaxed dark:text-slate-400">
          {description}
        </p>
      </div>

      {parameters && parameters.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">list_alt</span>
            Parameters
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-3">Field</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {parameters.map((param, index) => (
                  <tr key={index}>
                    <td className="px-4 py-3"><code className="text-brand-600 dark:text-brand-400">{param.field}</code></td>
                    <td className="px-4 py-3 text-slate-500">{param.type}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{param.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {children}
    </section>
  );
};