import { createContext, useContext } from 'react'

export const EventContext = createContext(null)

export function useEventContext() {
  const context = useContext(EventContext)

  if (!context) {
    throw new Error('useEventContext must be used within EventProvider')
  }

  return context
}
