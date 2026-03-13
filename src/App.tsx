import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { EndpointSection, LiveTesting } from './components/EndpointSection';
import { CodeSnippet } from './components/CodeSnippet';
import { ResponseViewer } from './components/ResponseViewer';
import { AlertNotifications } from './components/AlertNotifications';
import { ErrorCodes } from './components/ErrorCodes';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const nextMode = !prev;
      if (nextMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return nextMode;
    });
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const userEndpointParams = [
    { field: 'id', type: 'string', description: 'The unique identifier for the user.' },
    { field: 'include_meta', type: 'boolean', description: 'Optional. Include user metadata in response.' }
  ];

  const alertsData = [
    { type: 'success' as const, title: 'Success', message: 'Authentication successful. New session started.' },
    { type: 'info' as const, title: 'Information', message: 'Subscription renewals are processed every 30 days.' },
    { type: 'warning' as const, title: 'Warning', message: 'API rate limit approaching. 85% of monthly quota used.' },
    { type: 'error' as const, title: 'Critical Error', message: 'Failed to sync account data. Please try again later.' }
  ];

  const errorsData = [
    { code: 400, title: 'Bad Request', description: 'The request was unacceptable, often due to missing a required parameter.' },
    { code: 401, title: 'Unauthorized', description: 'No valid API key provided.' },
    { code: 404, title: 'Not Found', description: "The requested resource doesn't exist." }
  ];

  const sampleJson = `{
  <span class="text-brand-300">"status"</span>: <span class="text-amber-200">"success"</span>,
  <span class="text-brand-300">"data"</span>: <span class="text-indigo-300">{</span>
    <span class="text-brand-300">"id"</span>: <span class="text-amber-200">"usr_928374"</span>,
    <span class="text-brand-300">"name"</span>: <span class="text-amber-200">"Alex Rivera"</span>,
    <span class="text-brand-300">"email"</span>: <span class="text-amber-200">"alex@example.com"</span>,
    <span class="text-brand-300">"tier"</span>: <span class="text-amber-200">"premium"</span>,
    <span class="text-brand-300">"created_at"</span>: <span class="text-amber-200">"2023-10-12T08:30:00Z"</span>
  <span class="text-indigo-300">}</span>
}`;

  return (
    <>
      <Header
        onToggleMenu={toggleSidebar}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="max-w-4xl mx-auto p-4 space-y-12 pb-20">

        <EndpointSection
          id="endpoint-get-user"
          method="GET"
          path="/v1/users/{id}"
          title="Get User Profile"
          description="Retrieve detailed information about a specific user by their unique identifier. This endpoint returns basic profile data and subscription status."
          parameters={userEndpointParams}
        >
          <LiveTesting>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide dark:text-slate-400">Path Parameter: id</label>
              <input type="text" className="w-full text-sm border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 bg-slate-50/50 dark:bg-slate-800 dark:border-slate-700 dark:text-white" placeholder="user_id" defaultValue="usr_928374" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide dark:text-slate-400">Header: Authorization</label>
              <input type="text" className="w-full text-sm border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 bg-slate-50/50 dark:bg-slate-800 dark:border-slate-700 dark:text-white" placeholder="Bearer {token}" defaultValue="Bearer sk_test_..." />
            </div>
          </LiveTesting>

          <div className="space-y-4">
            <CodeSnippet
              tabs={['cURL', 'JavaScript', 'Python']}
              activeTab="cURL"
              content={`curl -X GET "https://api.nexus.io/v1/users/usr_928374" \\\n  -H "Authorization: Bearer sk_test_..."`}
            />
            <ResponseViewer
              status="OK"
              statusCode={200}
              timeMs={245}
              data={sampleJson}
            />
          </div>
        </EndpointSection>

        <hr className="border-slate-200 dark:border-slate-800"/>

        <AlertNotifications alerts={alertsData} />

        <hr className="border-slate-200 dark:border-slate-800"/>

        <EndpointSection
          id="endpoint-post-auth"
          method="POST"
          path="/v1/auth/login"
          title="Authenticate User"
          description="Generate an access token for an existing user. Requires email and password."
        >
          <LiveTesting buttonText="Execute Request">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide dark:text-slate-400">email</label>
              <input type="email" className="w-full text-sm border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 bg-slate-50/50 dark:bg-slate-800 dark:border-slate-700 dark:text-white" placeholder="user@domain.com" defaultValue="alex@example.com" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide dark:text-slate-400">password</label>
              <input type="password" className="w-full text-sm border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 bg-slate-50/50 dark:bg-slate-800 dark:border-slate-700 dark:text-white" defaultValue="••••••••" />
            </div>
          </LiveTesting>
        </EndpointSection>

        <ErrorCodes errors={errorsData} />

      </main>
    </>
  );
}

export default App;