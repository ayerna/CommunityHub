import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Heart, Menu, X, Phone, Home, BookOpen,
  AlertCircle, Megaphone, LayoutDashboard, ChevronDown
} from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/resources', label: 'Resources', icon: BookOpen },
  { to: '/emergency', label: 'Emergency', icon: AlertCircle },
  { to: '/notice-board', label: 'Notice Board', icon: Megaphone },
  { to: '/admin', label: 'Admin', icon: LayoutDashboard },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      height: 'var(--navbar-height)',
      background: 'var(--clr-primary)',
      zIndex: 900,
      boxShadow: '0 2px 12px rgba(15,38,71,0.25)',
    }}>
      <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', textDecoration: 'none' }}>
          <div style={{
            width: 38, height: 38, borderRadius: 'var(--radius-md)',
            background: 'var(--clr-red)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Heart size={20} color="white" fill="white" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 'var(--font-size-base)', color: 'white', lineHeight: 1.1 }}>
              Community Hub
            </div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'rgba(255,255,255,0.7)', lineHeight: 1 }}>
              🇮🇳 India
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }} className="desktop-nav">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-4)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 500,
                color: isActive ? 'white' : 'rgba(255,255,255,0.75)',
                background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                transition: 'all var(--transition-fast)',
                textDecoration: 'none',
              })}
              onMouseEnter={e => {
                if (!e.currentTarget.classList.contains('active')) {
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                }
              }}
              onMouseLeave={e => {
                if (!e.currentTarget.dataset.active) {
                  e.currentTarget.style.color = '';
                  e.currentTarget.style.background = '';
                }
              }}
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </div>

        {/* Emergency Button */}
        <a
          href="tel:112"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--clr-red)',
            color: 'white',
            borderRadius: 'var(--radius-md)',
            fontWeight: 700,
            fontSize: 'var(--font-size-sm)',
            textDecoration: 'none',
            transition: 'background var(--transition-fast)',
            flexShrink: 0,
          }}
          className="emergency-btn"
        >
          <Phone size={16} />
          112
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: 'white',
            padding: 'var(--space-2)',
            borderRadius: 'var(--radius-md)',
          }}
          className="hamburger"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{
          position: 'absolute',
          top: 'var(--navbar-height)',
          left: 0,
          right: 0,
          background: 'var(--clr-primary-dark)',
          padding: 'var(--space-4)',
          borderBottom: '2px solid rgba(255,255,255,0.1)',
          animation: 'slideDown var(--transition-base)',
          zIndex: 899,
        }}>
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                padding: 'var(--space-3) var(--space-4)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--space-1)',
                color: isActive ? 'white' : 'rgba(255,255,255,0.8)',
                background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                fontWeight: isActive ? 600 : 400,
                textDecoration: 'none',
                fontSize: 'var(--font-size-base)',
              })}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
          <div style={{ marginTop: 'var(--space-3)', paddingTop: 'var(--space-3)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <a
              href="tel:112"
              style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--clr-red)',
                color: 'white',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <Phone size={18} /> Call Emergency — 112
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .emergency-btn { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
