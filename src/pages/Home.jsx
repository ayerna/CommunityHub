import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, ChevronRight, Heart, Users, MapPin, Award } from 'lucide-react';
import StatCard from '../components/StatCard';
import AnnouncementCard from '../components/AnnouncementCard';
import { getResources, getResourceStats, getAnnouncements } from '../lib/db';

const CATEGORIES = [
  { id: 'hospitals',   label: 'Hospitals',        icon: '🏥', desc: 'Government & private hospitals',   color: '#1E40AF', bg: '#DBEAFE' },
  { id: 'blood_banks', label: 'Blood Banks',       icon: '🩸', desc: 'Blood donation & storage centers', color: '#B91C1C', bg: '#FEE2E2' },
  { id: 'ambulance',   label: 'Ambulance',         icon: '🚑', desc: '24/7 emergency ambulance services', color: '#9D174D', bg: '#FCE7F3' },
  { id: 'pharmacies',  label: 'Pharmacies',        icon: '💊', desc: 'Medicine stores & Jan Aushadhi',   color: '#065F46', bg: '#D1FAE5' },
  { id: 'ngos',        label: 'NGOs',              icon: '🤝', desc: 'Non-profits & community support',  color: '#5B21B6', bg: '#EDE9FE' },
  { id: 'helplines',   label: 'Emergency Helplines', icon: '📞', desc: 'Government helpline numbers',    color: '#92400E', bg: '#FEF3C7' },
];

export default function Home() {
  const [search, setSearch] = useState('');
  const [stats, setStats] = useState({ total: 0, cities: 0, categories: 6, available: 0 });
  const [announcements, setAnnouncements] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getResourceStats().then(s => setStats(s));
    getAnnouncements().then(({ data }) => setAnnouncements((data || []).slice(0, 3)));
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    if (search.trim()) navigate(`/resources?q=${encodeURIComponent(search.trim())}`);
    else navigate('/resources');
  }

  return (
    <div className="page-wrapper">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, var(--clr-primary-dark) 0%, var(--clr-primary) 50%, #1A5276 100%)',
        padding: 'var(--space-20) 0 var(--space-16)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 360, height: 360, borderRadius: '50%', background: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 280, height: 280, borderRadius: '50%', background: 'rgba(192,57,43,0.12)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          {/* Pill badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
            background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 'var(--radius-full)', padding: 'var(--space-2) var(--space-4)',
            marginBottom: 'var(--space-6)', color: 'rgba(255,255,255,0.9)',
            fontSize: 'var(--font-size-sm)', fontWeight: 600,
          }}>
            🇮🇳 Serving Communities Across India
          </div>

          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 900, color: 'white', lineHeight: 1.1,
            marginBottom: 'var(--space-5)',
            textShadow: '0 2px 8px rgba(0,0,0,0.2)',
          }}>
            Community Resource Hub
            <br />
            <span style={{ color: '#F8C471' }}>India</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'rgba(255,255,255,0.8)', lineHeight: 1.7,
            maxWidth: 600, margin: '0 auto var(--space-8)',
          }}>
            Find hospitals, blood banks, ambulance services, pharmacies, NGOs, and emergency helplines in your city — instantly.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} style={{ maxWidth: 640, margin: '0 auto var(--space-8)', display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <div className="search-wrapper" style={{ flex: 1, minWidth: 260 }}>
              <Search className="search-icon" size={20} />
              <input
                id="hero-search"
                type="text"
                placeholder="Search hospitals, blood banks, NGOs..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="form-control search-input"
                style={{ height: 52, fontSize: 'var(--font-size-base)', borderRadius: 'var(--radius-lg)' }}
              />
            </div>
            <button type="submit" className="btn btn-red btn-lg" style={{ height: 52, borderRadius: 'var(--radius-lg)', paddingInline: 'var(--space-8)' }}>
              <Search size={18} />
              Search
            </button>
          </form>

          {/* Quick chips */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center', flexWrap: 'wrap' }}>
            {['Ambulance 108', 'Police 100', 'Women Helpline 1091', 'Fire 101'].map(label => (
              <a
                key={label}
                href={`tel:${label.split(' ').pop()}`}
                style={{
                  padding: 'var(--space-2) var(--space-4)',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 'var(--radius-full)',
                  color: 'rgba(255,255,255,0.85)',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 500, textDecoration: 'none',
                  transition: 'all var(--transition-fast)',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'white'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
              >
                📞 {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick Access Cards ────────────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--clr-white)' }}>
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Find Resources Near You</h2>
            <p className="section-subtitle">Browse by category to quickly locate the help you need</p>
          </div>
          <div className="grid-3" style={{ gap: 'var(--space-5)' }}>
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                to={`/resources?category=${cat.id}`}
                style={{ textDecoration: 'none' }}
              >
                <div className="card" style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  padding: 'var(--space-8) var(--space-6)', textAlign: 'center',
                  cursor: 'pointer', gap: 'var(--space-3)',
                  borderTop: `4px solid ${cat.color}`,
                }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: 'var(--radius-2xl)',
                    background: cat.bg, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: '2rem',
                    transition: 'transform var(--transition-base)',
                  }}>
                    {cat.icon}
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: 'var(--font-size-lg)', color: 'var(--clr-gray-800)', marginBottom: 'var(--space-1)' }}>
                      {cat.label}
                    </h3>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--clr-gray-500)' }}>
                      {cat.desc}
                    </p>
                  </div>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
                    fontSize: 'var(--font-size-sm)', color: cat.color, fontWeight: 600, marginTop: 'var(--space-2)',
                  }}>
                    Browse <ChevronRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Statistics ────────────────────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--clr-gray-50)' }}>
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Community Impact</h2>
            <p className="section-subtitle">Connecting citizens with essential services across India</p>
          </div>
          <div className="grid-4">
            <StatCard icon="🏥" label="Total Resources" value={stats.total || 20} color="var(--clr-primary)" />
            <StatCard icon="🌆" label="Cities Covered" value={stats.cities || 6} color="var(--clr-red)" />
            <StatCard icon="📂" label="Categories" value={6} color="#9D174D" />
            <StatCard icon="✅" label="Available Now" value={stats.available || 18} color="var(--clr-success)" />
          </div>
        </div>
      </section>

      {/* ── Emergency Banner ──────────────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg, var(--clr-red-dark), var(--clr-red))', padding: 'var(--space-12) 0' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-6)', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800, color: 'white', marginBottom: 'var(--space-2)' }}>
              🚨 Emergency? Call 112 Immediately
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'var(--font-size-base)' }}>
              Single emergency number for Police, Ambulance & Fire across India
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <a href="tel:112" className="btn btn-outline-white btn-lg">
              📞 Call 112
            </a>
            <Link to="/emergency" className="btn btn-lg" style={{ background: 'white', color: 'var(--clr-red)', fontWeight: 700 }}>
              All Helplines <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Recent Announcements ──────────────────────────────────────────── */}
      {announcements.length > 0 && (
        <section className="section" style={{ background: 'var(--clr-white)' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div>
                <h2 className="section-title">Community Announcements</h2>
                <p className="section-subtitle">Latest events, health camps & volunteer opportunities</p>
              </div>
              <Link to="/notice-board" className="btn btn-outline">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid-3">
              {announcements.map(a => <AnnouncementCard key={a.id} announcement={a} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
