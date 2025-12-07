import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Sermons from './pages/Sermons';
import Rotas from './pages/Rotas';
import Verses from './pages/Verses';
import Gallery from './pages/Gallery';
import Prayer from './pages/Prayer';
import Liturgical from './pages/Liturgical';
import News from './pages/News';
import Volunteer from './pages/Volunteer';
import Stream from './pages/Stream';
import Directory from './pages/Directory';
import Ministries from './pages/Ministries';
import Lectionary from './pages/Lectionary';
import Give from './pages/Give';
import Contact from './pages/Contact';
import Feedback from './pages/Feedback';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import MemberLogin from './pages/MemberLogin';
import MemberRegister from './pages/MemberRegister';
import MemberDashboard from './pages/MemberDashboard';
import Donate from './pages/Donate';
import Bible from './pages/Bible';
import PrayerWall from './pages/PrayerWall';
import SearchModal from './components/SearchModal';

function App() {
  const [darkMode, setDarkMode] = React.useState(localStorage.getItem('darkMode') === 'true');
  const [searchOpen, setSearchOpen] = React.useState(false);

  React.useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <Router>
      <div className={darkMode ? 'app dark-mode' : 'app'}>
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} openSearch={() => setSearchOpen(true)} />
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/sermons" element={<Sermons />} />
            <Route path="/rotas" element={<Rotas />} />
            <Route path="/verses" element={<Verses />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/prayer" element={<Prayer />} />
            <Route path="/liturgical" element={<Liturgical />} />
            <Route path="/news" element={<News />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/stream" element={<Stream />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/lectionary" element={<Lectionary />} />
            <Route path="/give" element={<Give />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/bible" element={<Bible />} />
            <Route path="/prayer-wall" element={<PrayerWall />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/member-login" element={<MemberLogin />} />
            <Route path="/member-register" element={<MemberRegister />} />
            <Route path="/member-dashboard" element={<MemberDashboard />} />
          </Routes>
        </main>
        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
}

export default App;

