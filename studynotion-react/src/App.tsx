import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import PythonCatalog from './pages/PythonCatalog';
import WebDevCatalog from './pages/WebDevCatalog';
import AndroidDevCatalog from './pages/AndroidDevCatalog';
import BlockchainCatalog from './pages/BlockchainCatalog';
import AICatalog from './pages/AICatalog';
import DevOpsCatalog from './pages/DevOpsCatalog';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/catalog/python" element={<PythonCatalog />} />
          <Route path="/catalog/web-dev" element={<WebDevCatalog />} />
          <Route path="/catalog/android-dev" element={<AndroidDevCatalog />} />
          <Route path="/catalog/blockchain" element={<BlockchainCatalog />} />
          <Route path="/catalog/ai" element={<AICatalog />} />
          <Route path="/catalog/devops" element={<DevOpsCatalog />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
