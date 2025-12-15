// import React from 'react';
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import Services from './pages/Services';
// import Loans from './pages/Loans';
// import Account from './pages/Account';
// import Login from './pages/Login';
// import './App.css';

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       {/* Main Content */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/About" element={<About />} />
//         <Route path="/Contact" element={<Contact />} />
//         <Route path="/Services" element={<Services />} />
//         <Route path="/Loans" element={<Loans />} />
//         <Route path="/Account" element={<Account />} />
//         <Route path="/Login" element={<Login />} />
//       </Routes>

//       <Footer />
//     </BrowserRouter>
//   );
// }

// export default App;






import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Loans from './pages/Loans';
import Account from './pages/Account';
import LoginPopup from './components/LoginPopup';
import './App.css';

function App() {
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  return (
    <BrowserRouter>
      <Navbar onLoginClick={() => setShowLoginPopup(true)} />
      
      {/* Main Content */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Loans" element={<Loans />} />
        <Route path="/Account" element={<Account />} />
        {/* Remove the Login route since we're using a popup */}
      </Routes>

      <Footer />

      {/* Login Popup */}
      {showLoginPopup && (
        <LoginPopup onClose={() => setShowLoginPopup(false)} />
      )}
    </BrowserRouter>
  );
}

export default App;















// import React, { useState, useEffect } from 'react';
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import Services from './pages/Services';
// import Loans from './pages/Loans';
// import Account from './pages/Account';
// import LoginPopup from './components/LoginPopup';
// import './App.css';

// function App() {
//   const [showLoginPopup, setShowLoginPopup] = useState(false);

//   // Add/remove body class when popup opens/closes
//   useEffect(() => {
//     if (showLoginPopup) {
//       document.body.classList.add('login-popup-active');
//       // Force disable all CSS animations
//       document.querySelectorAll('*').forEach(el => {
//         el.style.animationPlayState = 'paused';
//         el.style.transition = 'none';
//       });
//     } else {
//       document.body.classList.remove('login-popup-active');
//       // Re-enable animations
//       document.querySelectorAll('*').forEach(el => {
//         el.style.animationPlayState = '';
//         el.style.transition = '';
//       });
//     }
//   }, [showLoginPopup]);

//   return (
//     <BrowserRouter>
//       <Navbar onLoginClick={() => setShowLoginPopup(true)} />
      
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/About" element={<About />} />
//         <Route path="/Contact" element={<Contact />} />
//         <Route path="/Services" element={<Services />} />
//         <Route path="/Loans" element={<Loans />} />
//         <Route path="/Account" element={<Account />} />
//       </Routes>

//       <Footer />

//       {showLoginPopup && (
//         <LoginPopup onClose={() => setShowLoginPopup(false)} />
//       )}
//     </BrowserRouter>
//   );
// }

// export default App;