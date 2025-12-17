import React from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import POS from './pages/POS.jsx'
import Realtime from './pages/Realtime.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <header className="app-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo">☕</div>
              <h1 className="app-title">POS System</h1>
            </div>
            <nav className="app-nav">
              <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <span className="nav-icon">🛍️</span>
                <span>Bán Hàng</span>
              </NavLink>
              <NavLink to="/realtime" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <span className="nav-icon">📊</span>
                <span>Đơn Hàng</span>
              </NavLink>
          </nav>
          </div>
        </header>

        <main className="app-main">
        <Routes>
          <Route path="/" element={<POS />} />
          <Route path="/realtime" element={<Realtime />} />
        </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

