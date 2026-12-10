import { Link } from 'react-router-dom';
import { useAuth } from '../lib/auth.jsx';

export default function UserCenter() {
  const { user } = useAuth();
  const name = user?.name ?? '';
  const email = user?.email ?? '';
  const initials = (name || 'U').slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-10">
        <header className="flex items-center justify-between">
          <Link
            to="/home"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700"
          >
            ← 返回首页
          </Link>
        </header>

        <section className="mt-12 rounded-2xl border border-slate-200/70 bg-white/80 p-8 shadow-card backdrop-blur">
          <h1 className="text-2xl font-bold text-slate-900">用户中心</h1>
          <p className="mt-1 text-sm text-slate-500">当前登录的账号信息</p>

          <div className="mt-8 flex items-center gap-5">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xl font-bold text-white">
              {initials}
            </span>
            <div>
              <p
                className="text-lg font-semibold text-slate-800"
                data-testid="user-center-name"
              >
                {name}
              </p>
              <p
                className="text-sm text-slate-500"
                data-testid="user-center-email"
              >
                {email}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
