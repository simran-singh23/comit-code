import { useState } from 'react'
import { EventContext } from './EventContext.jsx'

const initialEvents = [
  {
    id: 'wedding-luxe',
    title: 'Naulakha Luxe Wedding',
    type: 'Wedding',
    status: 'In Progress',
    date: '2026-05-18',
    venue: 'Patiala',
    city: 'Chandigarh',
    client: 'Aarav and Meher',
    priority: 'High',
    attendees: {
      confirmed: 320,
      capacity: 400,
    },
    budget: {
      planned: 1800000,
      spent: 1325000,
    },
    checklist: [
      'Vendor confirmation complete',
      'Bride entry rehearsal pending',
      'Stage floral mockup approved',
    ],
    notes:
      'Three-day destination style wedding with welcome dinner, sangeet, and reception.',
  },
  {
    id: 'tech-summit',
    title: 'North India Tech Summit',
    type: 'Corporate',
    status: 'Planning',
    date: '2026-06-04',
    venue: 'Patiala',
    city: 'Mohali',
    client: 'ScaleLoop Ventures',
    priority: 'Medium',
    attendees: {
      confirmed: 540,
      capacity: 800,
    },
    budget: {
      planned: 2400000,
      spent: 860000,
    },
    checklist: [
      'Speaker invitations sent',
      'Expo stalls layout in review',
      'Digital passes design in progress',
    ],
    notes:
      'Startup showcase and panel-heavy summit focused on SaaS founders and operator communities.',
  },
  {
    id: 'music-night',
    title: 'City Lights Music Night',
    type: 'Concert',
    status: 'Completed',
    date: '2026-03-12',
    venue: 'Patiala',
    city: 'Delhi',
    client: 'EchoBeat Live',
    priority: 'Low',
    attendees: {
      confirmed: 1800,
      capacity: 2000,
    },
    budget: {
      planned: 3200000,
      spent: 3010000,
    },
    checklist: [
      'Artist hospitality closed',
      'Security report shared',
      'Sponsor payout settled',
    ],
    notes:
      'High-energy concert format with premium lounge experience and 12 sponsor booths.',
  },
]

export function EventProvider({ children }) {
  const [events] = useState(initialEvents)

  const totalRevenue = events.reduce((sum, event) => sum + event.budget.spent, 0)
  const totalGuests = events.reduce((sum, event) => sum + event.attendees.confirmed, 0)
  const upcomingEvents = events.filter((event) => event.status !== 'Completed')

  const value = {
    events,
    stats: {
      totalRevenue,
      totalGuests,
      activeEvents: upcomingEvents.length,
      completionRate: Math.round(
        (events.filter((event) => event.status === 'Completed').length / events.length) * 100,
      ),
    },
  }

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>
}
