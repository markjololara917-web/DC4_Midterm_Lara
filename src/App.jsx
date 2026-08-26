import { Link, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Register from "./pages/Register";
import Confirmation from "./pages/Confirmation";

function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          Event<span>Hub</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/register" className="nav-button">
            Register
          </Link>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© 2026 EventHub. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;