import Parent from "@/components/Parent"
import Count from '@/hooks/Count'
import { StudentContext } from "@/StudentContext"
import SendMessage from "@/services/SendMessage"

const About = () => {
  const StudentName = "Student"

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-5 py-10 text-left sm:px-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-violet-700">About Taskflow</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          A simple space to keep your work moving.
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          Taskflow helps you organize priorities and make progress one task at a time. Use the task page to manage your list, or try the live message panel below.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Live messages</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Send a message to the connected workspace. Messages appear here when the server is available.
          </p>
          <div className="mt-5">
            <SendMessage />
          </div>
        </div>

        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Workspace greeting</h2>
            <StudentContext.Provider value={StudentName}>
              <Parent />
            </StudentContext.Provider>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <h2 className="text-xl font-semibold text-slate-900">Quick counter</h2>
            <Count />
          </div>
        </div>
      </section>
    </main>
  )
}

export default About
