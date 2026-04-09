import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { EventProvider } from './context/EventProvider.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import EventDetailPage from './pages/EventDetailPage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import OverviewPage from './pages/OverviewPage.jsx'

function App() {
  return (
    <EventProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/overview" replace />} />
            <Route path="overview" element={<OverviewPage />} />
            <Route path="events" element={<EventsPage />}>
              <Route
                index
                element={
                  <p className="grid min-h-full place-items-center text-sm text-slate-500">
                    Select event
                  </p>
                }
              />
              <Route path=":eventId" element={<EventDetailPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </EventProvider>
  )
}

export default App
