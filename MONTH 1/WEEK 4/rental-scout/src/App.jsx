import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import BrowsePage from './pages/BrowsePage'
import RentalDetailPage from './pages/RentalDetailPage'
import InquiryPage from './pages/InquiryPage'
import SavedPage from './pages/SavedPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'
import './App.css'

function App() {
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('rental-scout-saved')) ?? []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('rental-scout-saved', JSON.stringify(savedIds))
  }, [savedIds])

  function toggleSaved(rentalId) {
    setSavedIds((currentIds) => currentIds.includes(rentalId)
      ? currentIds.filter((id) => id !== rentalId)
      : [...currentIds, rentalId])
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<BrowsePage savedIds={savedIds} onToggleSaved={toggleSaved} />} />
          <Route path="/rentals/:rentalId" element={<RentalDetailPage savedIds={savedIds} onToggleSaved={toggleSaved} />} />
          <Route path="/rentals/:rentalId/inquire" element={<InquiryPage />} />
          <Route path="/saved" element={<SavedPage savedIds={savedIds} onToggleSaved={toggleSaved} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
