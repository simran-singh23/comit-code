const events = [
  {
    id: 'wedding-luxe',
    title: 'Naulakha Luxe Wedding',
    type: 'Wedding',
    status: 'In Progress',
    date: '2026-05-18',
    venue: 'Patiala',
    city: 'Chandigarh',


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
    
  },
  {
    id: 'tech-summit',
    title: 'North India Tech Summit',
    type: 'Corporate',
        status: 'Planning',
    date: '2026-06-04',
    venue: 'Patiala',
          
    city: 'Mohali',
    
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
   
  },
]

export function useEventContext() {
  return { events }
}
