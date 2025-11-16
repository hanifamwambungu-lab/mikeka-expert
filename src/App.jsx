import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FadingLogo from './components/FadingLogo';
import Home from './pages/Home';
import Predictions from './pages/Predictions';
import Premium from './pages/Premium';
import Articles from './pages/Articles';
import AdminDashboard from './components/AdminDashboard';
import SignIn from './pages/SignIn';
import Register from './pages/Register';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/predictions" element={<Predictions />} />
            <Route path="/premium" element={<Premium />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
        <FadingLogo />
      </div>
    </Router>
  );
}

export default App;
