import { ArrowRight, CheckCircle2, Clock3, ListTodo, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 text-left sm:px-8 sm:py-20">
      <section className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-800">
            <Sparkles size={16} aria-hidden="true" />
            A clearer way to get things done
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-6xl">
            Make room for your best work.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Keep your priorities in view, organize your day, and turn your plans into progress — all in one simple workspace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/task"
              className="inline-flex items-center gap-2 rounded-lg bg-violet-700 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-violet-800"
            >
              Open your tasks <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/about"
              className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Learn more
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Sign in to create and manage your personal task list.
          </p>
        </div>

        <div className="rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 shadow-xl shadow-violet-100/60 sm:p-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-5">
            <div>
              <p className="text-sm font-medium text-slate-500">YOUR WORKSPACE</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">Today, with focus</h2>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">On track</span>
          </div>
          <div className="space-y-3 py-5">
            <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
              <CheckCircle2 className="shrink-0 text-emerald-600" size={22} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-slate-800">Review project milestones</p>
                <p className="mt-1 text-sm text-slate-500">Completed</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">Done</span>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
              <Clock3 className="shrink-0 text-amber-500" size={22} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-slate-800">Prepare for the next big idea</p>
                <p className="mt-1 text-sm text-slate-500">Your next priority</p>
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">Today</span>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
              <ListTodo className="shrink-0 text-violet-600" size={22} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-slate-800">Plan your week</p>
                <p className="mt-1 text-sm text-slate-500">A little progress adds up</p>
              </div>
              <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">Next</span>
            </div>
          </div>
          <Link to="/task" className="block rounded-xl border border-dashed border-violet-300 p-4 text-center font-medium text-violet-800 transition hover:bg-violet-50">
            View your task list <ArrowRight className="ml-1 inline" size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mt-20 grid gap-8 border-t border-slate-200 pt-10 sm:grid-cols-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Stay organized</h2>
          <p className="mt-2 leading-7 text-slate-600">Keep tasks, details, and priorities together so nothing gets lost.</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Focus on what matters</h2>
          <p className="mt-2 leading-7 text-slate-600">See what needs attention and make steady progress one task at a time.</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Make it yours</h2>
          <p className="mt-2 leading-7 text-slate-600">Sign in to manage your workspace and keep your plans moving.</p>
        </div>
      </section>
    </main>
  )
}

export default Home
