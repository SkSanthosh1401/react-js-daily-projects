import { Link, Route, Routes } from "react-router-dom";
import ListingsPage from "./pages/ListingsPage";
import ListingDetailsPage from "./pages/ListingDetailsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListingsPage />} />

      <Route path="/listings/:id" element={<ListingDetailsPage />} />

      <Route
        path="*"
        element={
          <main>
            <h1>Page not found</h1>
            <Link to="/">Return to listings</Link>
          </main>
        }
      />
    </Routes>
  );
}

export default App;
