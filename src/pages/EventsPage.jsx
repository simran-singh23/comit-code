import { NavLink, Outlet } from 'react-router-dom'
import { useEventContext } from '../context/EventContext.jsx'

function EventsPage() {
  const { events } = useEventContext()

  return (
    <section className="grid gap-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-500">book now</p>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Events</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        
         <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="grid gap-3">
            {events.map((event) => (

              <NavLink
                key={event.id}
                to={event.id}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl border px-4 py-3 transition ${
                    isActive
                      ? 'border-blue-200 bg-blue-50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`
                }
              >
                <strong className="text-sm font-semibold text-slate-900">{event.title}</strong>
               
                <span className="text-sm text-slate-500">
                  {event.date}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div className="min-h-[220px] rounded-2xl border
         border-slate-200 bg-white p-5 shadow-sm">



          <Outlet />
        </div>
      </div>
    </section>
  )
}

export default EventsPage
