import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import BrowsePage from './pages/BrowsePage'
import EventDetailsPage from './pages/EventDetailsPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import SavedPage from './pages/SavedPage'

function App() {
  const [savedEventIds, setSavedEventIds] = useState(() => {
    try {
      const savedValue = localStorage.getItem('gatherly-saved-events')
      return savedValue ? JSON.parse(savedValue) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('gatherly-saved-events', JSON.stringify(savedEventIds))
  }, [savedEventIds])

  function toggleSavedEvent(eventId) {
    setSavedEventIds((currentIds) =>
      currentIds.includes(eventId)
        ? currentIds.filter((id) => id !== eventId)
        : [...currentIds, eventId],
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout savedCount={savedEventIds.length} />}>
          <Route
            path="/"
            element={
              <HomePage savedEventIds={savedEventIds} onToggleSaved={toggleSavedEvent} />
            }
          />
          <Route
            path="/events"
            element={
              <BrowsePage savedEventIds={savedEventIds} onToggleSaved={toggleSavedEvent} />
            }
          />
          <Route
            path="/events/:eventId"
            element={
              <EventDetailsPage savedEventIds={savedEventIds} onToggleSaved={toggleSavedEvent} />
            }
          />
          <Route
            path="/saved"
            element={
              <SavedPage savedEventIds={savedEventIds} onToggleSaved={toggleSavedEvent} />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
