import { Link } from 'react-router-dom'
import { useEventContext } from '../context/EventContext.jsx'

function OverviewPage() {
  const { events } = useEventContext()
  const firstEvent = events[0]

  return (
    <section className="grid gap-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-500">Quick look</p>

        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Overview</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-sm text-slate-500">Total Events</span>

          <strong className="mt-1 block text-lg font-semibold text-slate-900">
            {events.length}
                       
                       </strong>
        </article>
       
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
             
              <span className="text-sm text-slate-500">First Event</span>
          <strong className="mt-1 block text-lg font-semibold text-slate-900">
            {firstEvent.title}
          </strong>
        </article>
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <Link
          to={`/events/${firstEvent.id}`}
          className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Open first event
        </Link>
      </article>

      <section className="grid gap-4 md:grid-cols-2">
        <img
          src="https://i.pinimg.com/736x/57/7a/12/577a1271b9daebccea99feb87f2f1ab2.jpg"
          alt="Event inspiration 1"
          className="h-72 w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
        />
        <img
          src="https://i.pinimg.com/736x/e4/73/5e/e4735e2843bc55fab89b96a8b5f317fc.jpg"
          alt="Event inspiration 2"
          className="h-72 w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
        />
        <img
          src="https://i.pinimg.com/736x/76/9f/2d/769f2dc2b2b08ebc9ba5c5da2cb021a4.jpg"
          alt="Event inspiration 2"
          className="h-72 w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
        />
        <img
          src="https://i.pinimg.com/736x/26/e8/5e/26e85e0987fe762eb567443123b5498b.jpg"
          alt="Event inspiration 2"
          className="h-72 w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
        />
      </section>
    </section>
  )
}

export default OverviewPage
