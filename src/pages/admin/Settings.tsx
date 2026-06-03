import { useState } from 'react';
import { Database, Key } from 'lucide-react';
import { hasSupabaseConfig, supabase } from '../../lib/supabase';

const Settings = () => {
  const [testing, setTesting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const testConnection = async () => {
    setTesting(true);
    setConnectionStatus('idle');
    try {
      if (!hasSupabaseConfig || !supabase) {
        throw new Error('Supabase environment variables are not configured.');
      }

      const { error } = await supabase.from('blog_posts').select('count').limit(1);
      if (error) throw error;
      setConnectionStatus('success');
    } catch (error) {
      console.error('Connection error:', error);
      setConnectionStatus('error');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">تنظیمات</h1>
        <p className="text-slate-500 mt-1">تنظیمات دیتابیس و سایت</p>
      </div>

      {/* Database Connection */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
            <Database className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">اتصال دیتابیس</h2>
            <p className="text-slate-500 text-sm">وضعیت اتصال به Supabase</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div>
              <p className="font-medium text-slate-700">وضعیت اتصال</p>
              <p className="text-sm text-slate-500 mt-1">
                {connectionStatus === 'idle' && 'هنوز تست نشده'}
                {connectionStatus === 'success' && 'متصل ✓'}
                {connectionStatus === 'error' && 'خطا در اتصال ✗'}
              </p>
            </div>
            <button
              onClick={testConnection}
              disabled={testing}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                connectionStatus === 'success'
                  ? 'bg-green-100 text-green-700'
                  : connectionStatus === 'error'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {testing ? 'در حال تست...' : 'تست اتصال'}
            </button>
          </div>
        </div>
      </div>

      {/* Environment Variables */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
            <Key className="h-6 w-6 text-yellow-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">متغیرهای محیطی</h2>
            <p className="text-slate-500 text-sm">تنظیمات مورد نیاز در فایل .env</p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto">
          <pre className="text-sm text-slate-300 font-mono" dir="ltr">
{`VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key_here`}
          </pre>
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <p className="text-sm text-blue-700">
            <strong>راهنما:</strong> برای دریافت Anon Key به داشبورد Supabase مراجعه کنید: 
            Settings → API → Project API keys → anon public
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
