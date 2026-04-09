import { useParams } from 'react-router-dom'
import { useEventContext } from '../context/EventContext.jsx'

function EventDetailPage() {
  const { eventId } = useParams()
  const { events } = useEventContext()
  
  
  
  
  
  
  
  const event = events.find((item) => item.id === eventId)

  if (!event) {
    return <p className="grid min-h-full place-items-center text-sm text-slate-500">Event not found</p>
  }

  return (
    <div className="grid gap-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">Selected event</p>
        <h3 className="mt-1 text-xl font-semibold text-slate-900">{event.title}</h3>
      </div>
      <div className="grid gap-3 rounded-2xl bg-slate-50 p-4">
       
       <p className="text-sm text-slate-600">Date: {event.date}</p>
       
        <p className="text-sm text-slate-600">Venue: {event.venue}</p>
        <p className="text-sm text-slate-600">Status: {event.status}</p>
      </div>
    </div>
  )
}

export default EventDetailPage
