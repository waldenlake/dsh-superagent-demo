import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // No reset backend exists yet, so this only acknowledges the request.
    setSubmitted(true);
  };

  return (
    <AuthLayout
      title="找回密码"
      subtitle="输入注册邮箱，我们会协助你重置密码"
      action={
        <>
          想起密码了？
          <Link
            to="/login"
            className="ml-1 font-semibold text-brand-600 hover:text-brand-700"
          >
            返回登录
          </Link>
        </>
      }
    >
      {submitted ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            如果该邮箱已注册，我们会向其发送密码重置说明。
          </div>
          <Link
            to="/login"
            className="block w-full rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-brand-500/30"
          >
            返回登录
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
              邮箱
            </span>
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-500/15"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:from-brand-600 hover:to-brand-800"
          >
            发送重置说明
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
