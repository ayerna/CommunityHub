import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';
import ResourceCard from '../components/ResourceCard';
import { getResources, getUniqueCities } from '../lib/db';

const CATEGORIES = [
  { value: '', label: 'All Categories' },
  { value: 'hospitals',   label: '🏥 Hospitals' },
  { value: 'blood_banks', label: '🩸 Blood Banks' },
  { value: 'ambulance',   label: '🚑 Ambulance' },
  { value: 'pharmacies',  label: '💊 Pharmacies' },
  { value: 'ngos',        label: '🤝 NGOs' },
  { value: 'helplines',   label: '📞 Helplines' },
];

const CITIES = ['', 'New Delhi', 'Mumbai', 'Chennai', 'Bengaluru', 'Hyderabad', 'Pune', 'Kolkata', 'All India'];

export default function ResourceDirectory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [city, setCity]       = useState(searchParams.get('city') || '');
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setLoading(true);
    getResources({ search: debouncedSearch, category, city }).then(({ data }) => {
      setResources(data || []);
      setLoading(false);
    });

    // Sync URL params
    const params = {};
    if (debouncedSearch) params.q = debouncedSearch;
    if (category) params.category = category;
    if (city) params.city = city;
    setSearchParams(params, { replace: true });
  }, [debouncedSearch, category, city]);

  function clearFilters() {
    setSearch('');
    setCategory('');
    setCity('');
    setSearchParams({});
  }

  const hasFilters = search || category || city;

  const categoryMeta = CATEGORIES.find(c => c.value === category);

  return (
    <div className="page-wrapper" style={{ background: 'var(--clr-gray-50)' }}>
      {/* Page Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--clr-primary-dark), var(--clr-primary))',
        padding: 'var(--space-12) 0 var(--space-8)',
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            <span style={{ fontSize: '1.5rem' }}>📋</span>
            <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 900, color: 'white' }}>
              Resource Directory
            </h1>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 'var(--font-size-base)', marginBottom: 'var(--space-8)' }}>
            Search and filter through all community resources across India
          </p>

          {/* Search & Filters */}
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <div className="search-wrapper" style={{ flex: '1 1 300px' }}>
              <Search className="search-icon" size={18} style={{ color: 'var(--clr-gray-400)' }} />
              <input
                id="resource-search"
                type="text"
                placeholder="Search by name or description..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="form-control search-input"
                style={{ height: 48 }}
              />
            </div>
            <select
              id="category-filter"
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="form-control"
              style={{ flex: '0 1 200px', height: 48 }}
            >
              {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <select
              id="city-filter"
              value={city}
              onChange={e => setCity(e.target.value)}
              className="form-control"
              style={{ flex: '0 1 180px', height: 48 }}
            >
              <option value="">All Cities</option>
              {CITIES.filter(Boolean).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {hasFilters && (
              <button onClick={clearFilters} className="btn btn-outline-white" style={{ height: 48, flexShrink: 0 }}>
                <X size={16} /> Clear
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container section-sm">
        {/* Results header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          <div>
            <span style={{ fontWeight: 700, color: 'var(--clr-gray-800)', fontSize: 'var(--font-size-lg)' }}>
              {loading ? 'Loading...' : `${resources.length} resource${resources.length !== 1 ? 's' : ''} found`}
            </span>
            {hasFilters && !loading && (
              <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-2)', flexWrap: 'wrap' }}>
                {search && <span className="badge" style={{ background: 'var(--clr-primary-50)', color: 'var(--clr-primary)' }}>Search: "{search}"</span>}
                {category && <span className="badge" style={{ background: 'var(--clr-primary-50)', color: 'var(--clr-primary)' }}>{categoryMeta?.label}</span>}
                {city && <span className="badge" style={{ background: 'var(--clr-primary-50)', color: 'var(--clr-primary)' }}>📍 {city}</span>}
              </div>
            )}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="loading-center">
            <div className="spinner" />
            <span>Loading resources...</span>
          </div>
        )}

        {/* Empty */}
        {!loading && resources.length === 0 && (
          <div className="empty-state">
            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-3)' }}>🔍</div>
            <h3 style={{ fontWeight: 700, fontSize: 'var(--font-size-xl)', color: 'var(--clr-gray-700)', marginBottom: 'var(--space-2)' }}>
              No resources found
            </h3>
            <p style={{ color: 'var(--clr-gray-500)', marginBottom: 'var(--space-4)' }}>
              Try adjusting your search or filters
            </p>
            <button onClick={clearFilters} className="btn btn-primary">
              Clear Filters
            </button>
          </div>
        )}

        {/* Grid */}
        {!loading && resources.length > 0 && (
          <div className="grid-3">
            {resources.map(r => <ResourceCard key={r.id} resource={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}
