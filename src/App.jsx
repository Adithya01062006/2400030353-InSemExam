import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './Home'
import Courses from './Courses'
import Contact from './Contact'

function App() {
  return (
    <Router>
      <div>
        {/* Navigation Bar */}
        <nav style={{ padding: '10px', background: '#eee' }}>
          <Link to="/" style={{ margin: '10px' }}>Home</Link>
          <Link to="/courses" style={{ margin: '10px' }}>Courses</Link>
          <Link to="/contact" style={{ margin: '10px' }}>Contact</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
