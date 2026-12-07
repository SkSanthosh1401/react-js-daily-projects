import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import FreelancerDetailPage from "./pages/FreelancerDetailPage";
import BrowsePage from "./pages/BrowsePage";
import { useEffect, useState } from "react";
import SavedPage from "./pages/SavedPage";
import InquiryPage from "./pages/InquiryPage";

function NotFoundPage() {
  return <h2>Page not found</h2>;
}

function App() {
  const [savedIds, setSavedIds] = useState(() => {
    const storedIds = localStorage.getItem("savedFreelancerIds");

    return storedIds ? JSON.parse(storedIds) : [];
  });
  useEffect(() => {
    localStorage.setItem("savedFreelancerIds", JSON.stringify(savedIds));
  }, [savedIds]);

  function handleToggleSave(freelancerId) {
    setSavedIds((currentIds) => {
      const isAlreadySaved = currentIds.includes(freelancerId);

      if (isAlreadySaved) {
        return currentIds.filter((id) => id !== freelancerId);
      }

      return [...currentIds, freelancerId];
    });
  }
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          index
          element={
            <BrowsePage savedIds={savedIds} onToggleSave={handleToggleSave} />
          }
        />{" "}
        <Route path="freelancers/:id" element={<FreelancerDetailPage />} />
        <Route path="inquiry/:id" element={<InquiryPage />} />
        <Route
          path="saved"
          element={
            <SavedPage savedIds={savedIds} onToggleSave={handleToggleSave} />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
