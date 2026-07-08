import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Causes from "./pages/Causes";
import Effects from "./pages/Effects";
import Solutions from "./pages/Solutions";
import EgyptToday from "./pages/EgyptToday";

function App() {
  // Using location.pathname as a key forces each route's content to remount
  // on navigation, which re-triggers the CSS entrance animation on every
  // page visit (see .page-fade in index.css).
  const location = useLocation();

  // Jump back to the top of the page whenever the route changes, so a long
  // page like Effects doesn't leave the next page scrolled halfway down.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/causes" element={<Causes />} />
          <Route path="/effects" element={<Effects />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/egypt-today" element={<EgyptToday />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
