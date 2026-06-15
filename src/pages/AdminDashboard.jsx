import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, X, LogOut, BarChart3, Users, Megaphone, CheckSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  getResources, createResource, updateResource, deleteResource,
  getAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement,
  getResourceStats, adminLogout,
} from '../lib/db';

const CATEGORIES = [
  { value: 'hospitals',   label: '🏥 Hospitals' },
  { value: 'blood_banks', label: '🩸 Blood Banks' },
  { value: 'ambulance',   label: '🚑 Ambulance' },
  { value: 'pharmacies',  label: '💊 Pharmacies' },
  { value: 'ngos',        label: '🤝 NGOs' },
  { value: 'helplines',   label: '📞 Helplines' },
];

const STATUSES = [
  { value: 'available',   label: 'Available' },
  { value: 'limited',     label: 'Limited' },
  { value: 'unavailable', label: 'Unavailable' },
];

const ANN_CATS = [
  { value: 'health_camp',    label: '🏥 Health Camp' },
  { value: 'blood_donation', label: '🩸 Blood Donation' },
  { value: 'volunteer',      label: '🤝 Volunteer' },
  { value: 'awareness',      label: '📢 Awareness' },
];

const EMPTY_RESOURCE = { name: '', category: 'hospitals', city: '', address: '', phone: '', availability_status: 'available', description: '', latitude: '', longitude: '', operating_hours: '' };
const EMPTY_ANN      = { title: '', description: '', category: 'health_camp', event_date: '', location: '', organizer: '' };

function Modal({ title, onClose, children, footer }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-lg)', color: 'var(--clr-gray-800)' }}>{title}</h2>
          <button onClick={onClose} className="btn btn-icon" style={{ color: 'var(--clr-gray-500)', background: 'none', border: 'none' }}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [tab, setTab]           = useState('resources');
  const [resources, setResources]     = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [stats, setStats]       = useState({});
  const [loading, setLoading]   = useState(true);

  const [resourceModal, setResourceModal] = useState(false);
  const [annModal, setAnnModal]           = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [editingAnn, setEditingAnn]           = useState(null);
  const [resourceForm, setResourceForm] = useState(EMPTY_RESOURCE);
  const [annForm, setAnnForm]           = useState(EMPTY_ANN);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const loadData = useCallback(async () => {
    setLoading(true);
    const [resData, annData, statsData] = await Promise.all([
      getResources(),
      getAnnouncements(),
      getResourceStats(),
    ]);
    setResources(resData.data || []);
    setAnnouncements(annData.data || []);
    setStats(statsData);
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  // ── Logout ──────────────────────────────────────────────────────────────
  async function handleLogout() {
    await adminLogout();
    sessionStorage.removeItem('admin_session');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  }

  // ── Resource CRUD ────────────────────────────────────────────────────────
  function openAddResource() { setEditingResource(null); setResourceForm(EMPTY_RESOURCE); setResourceModal(true); }
  function openEditResource(r) { setEditingResource(r); setResourceForm({ ...r }); setResourceModal(true); }

  async function saveResource() {
    setSaving(true);
    const { error } = editingResource
      ? await updateResource(editingResource.id, resourceForm)
      : await createResource(resourceForm);

    if (error) { toast.error('Failed to save resource'); }
    else { toast.success(editingResource ? 'Resource updated!' : 'Resource added!'); setResourceModal(false); loadData(); }
    setSaving(false);
  }

  async function handleDeleteResource(id, name) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const { error } = await deleteResource(id);
    if (error) toast.error('Failed to delete');
    else { toast.success('Resource deleted'); loadData(); }
  }

  // ── Announcement CRUD ────────────────────────────────────────────────────
  function openAddAnn() { setEditingAnn(null); setAnnForm(EMPTY_ANN); setAnnModal(true); }
  function openEditAnn(a) { setEditingAnn(a); setAnnForm({ ...a }); setAnnModal(true); }

  async function saveAnn() {
    setSaving(true);
    const { error } = editingAnn
      ? await updateAnnouncement(editingAnn.id, annForm)
      : await createAnnouncement(annForm);
    if (error) { toast.error('Failed to save'); }
    else { toast.success(editingAnn ? 'Updated!' : 'Added!'); setAnnModal(false); loadData(); }
    setSaving(false);
  }

  async function handleDeleteAnn(id, title) {
    if (!confirm(`Delete "${title}"?`)) return;
    const { error } = await deleteAnnouncement(id);
    if (error) toast.error('Failed to delete');
    else { toast.success('Deleted'); loadData(); }
  }

  const session = JSON.parse(sessionStorage.getItem('admin_session') || '{}');

  return (
    <div className="page-wrapper" style={{ background: 'var(--clr-gray-50)' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--clr-primary-dark), var(--clr-primary))', padding: 'var(--space-8) 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 900, color: 'white', marginBottom: 4 }}>
              ⚙️ Admin Dashboard
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'var(--font-size-sm)' }}>
              Logged in as <strong style={{ color: 'white' }}>{session.email}</strong>
            </p>
          </div>
          <button onClick={handleLogout} className="btn btn-outline-white">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      <div className="container section-sm">

        {/* Stats Row */}
        <div className="grid-4" style={{ marginBottom: 'var(--space-8)' }}>
          {[
            { icon: '🏥', label: 'Total Resources', value: resources.length, color: 'var(--clr-primary)' },
            { icon: '✅', label: 'Available',        value: resources.filter(r => r.availability_status === 'available').length, color: 'var(--clr-success)' },
            { icon: '📋', label: 'Announcements',    value: announcements.length, color: '#9D174D' },
            { icon: '🌆', label: 'Cities',           value: new Set(resources.map(r => r.city)).size, color: 'var(--clr-accent)' },
          ].map(s => (
            <div key={s.label} className="card" style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
              <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>{s.icon}</div>
              <div style={{ fontWeight: 900, fontSize: 'var(--font-size-3xl)', color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)', marginTop: 4, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)', borderBottom: '2px solid var(--clr-gray-200)', paddingBottom: 'var(--space-4)' }}>
          {[
            { key: 'resources',     icon: <Users size={16} />,     label: 'Resources' },
            { key: 'announcements', icon: <Megaphone size={16} />, label: 'Announcements' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-5)',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                background: tab === t.key ? 'var(--clr-primary)' : 'transparent',
                color: tab === t.key ? 'white' : 'var(--clr-gray-600)',
                fontWeight: tab === t.key ? 700 : 500,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                fontSize: 'var(--font-size-sm)',
              }}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Resources Tab */}
        {tab === 'resources' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
              <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-xl)', color: 'var(--clr-gray-800)' }}>
                Manage Resources ({resources.length})
              </h2>
              <button onClick={openAddResource} className="btn btn-primary">
                <Plus size={16} /> Add Resource
              </button>
            </div>

            {loading ? <div className="loading-center"><div className="spinner" /></div> : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>City</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resources.map(r => (
                      <tr key={r.id}>
                        <td style={{ fontWeight: 600, color: 'var(--clr-gray-800)' }}>{r.name}</td>
                        <td>
                          <span className={`badge badge-${r.category === 'blood_banks' ? 'blood' : r.category === 'helplines' ? 'helpline' : r.category.replace('pharmacies','pharmacy').replace('hospitals','hospital').replace('ambulance','ambulance').replace('ngos','ngo')}`}>
                            {CATEGORIES.find(c => c.value === r.category)?.label || r.category}
                          </span>
                        </td>
                        <td>{r.city}</td>
                        <td><a href={`tel:${r.phone}`} style={{ color: 'var(--clr-primary)', fontWeight: 600 }}>{r.phone}</a></td>
                        <td>
                          <span className={`badge badge-${r.availability_status}`}>
                            {r.availability_status}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                            <button onClick={() => openEditResource(r)} className="btn btn-outline btn-sm">
                              <Edit2 size={12} /> Edit
                            </button>
                            <button onClick={() => handleDeleteResource(r.id, r.name)} className="btn btn-danger btn-sm">
                              <Trash2 size={12} /> Del
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Announcements Tab */}
        {tab === 'announcements' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
              <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-xl)', color: 'var(--clr-gray-800)' }}>
                Manage Announcements ({announcements.length})
              </h2>
              <button onClick={openAddAnn} className="btn btn-primary">
                <Plus size={16} /> Add Announcement
              </button>
            </div>

            {loading ? <div className="loading-center"><div className="spinner" /></div> : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Event Date</th>
                      <th>Location</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {announcements.map(a => (
                      <tr key={a.id}>
                        <td style={{ fontWeight: 600, color: 'var(--clr-gray-800)', maxWidth: 240 }}>
                          <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.title}</div>
                        </td>
                        <td>
                          <span className={`badge badge-${a.category === 'health_camp' ? 'health' : a.category === 'blood_donation' ? 'donation' : a.category}`}>
                            {ANN_CATS.find(c => c.value === a.category)?.label || a.category}
                          </span>
                        </td>
                        <td>{new Date(a.event_date).toLocaleDateString('en-IN')}</td>
                        <td style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {a.location || '—'}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                            <button onClick={() => openEditAnn(a)} className="btn btn-outline btn-sm">
                              <Edit2 size={12} /> Edit
                            </button>
                            <button onClick={() => handleDeleteAnn(a.id, a.title)} className="btn btn-danger btn-sm">
                              <Trash2 size={12} /> Del
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Resource Modal ─────────────────────────────────────────────────── */}
      {resourceModal && (
        <Modal
          title={editingResource ? 'Edit Resource' : 'Add New Resource'}
          onClose={() => setResourceModal(false)}
          footer={
            <>
              <button onClick={() => setResourceModal(false)} className="btn btn-outline">Cancel</button>
              <button onClick={saveResource} className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editingResource ? 'Update Resource' : 'Add Resource'}
              </button>
            </>
          }
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Name *</label>
              <input className="form-control" value={resourceForm.name} onChange={e => setResourceForm(p => ({ ...p, name: e.target.value }))} placeholder="Resource name" required />
            </div>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select className="form-control" value={resourceForm.category} onChange={e => setResourceForm(p => ({ ...p, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">City *</label>
              <input className="form-control" value={resourceForm.city} onChange={e => setResourceForm(p => ({ ...p, city: e.target.value }))} placeholder="e.g. New Delhi" />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Address *</label>
              <input className="form-control" value={resourceForm.address} onChange={e => setResourceForm(p => ({ ...p, address: e.target.value }))} placeholder="Full address" />
            </div>
            <div className="form-group">
              <label className="form-label">Phone *</label>
              <input className="form-control" value={resourceForm.phone} onChange={e => setResourceForm(p => ({ ...p, phone: e.target.value }))} placeholder="Phone number" />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-control" value={resourceForm.availability_status} onChange={e => setResourceForm(p => ({ ...p, availability_status: e.target.value }))}>
                {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Latitude</label>
              <input className="form-control" type="number" step="any" value={resourceForm.latitude} onChange={e => setResourceForm(p => ({ ...p, latitude: e.target.value }))} placeholder="e.g. 28.6139" />
            </div>
            <div className="form-group">
              <label className="form-label">Longitude</label>
              <input className="form-control" type="number" step="any" value={resourceForm.longitude} onChange={e => setResourceForm(p => ({ ...p, longitude: e.target.value }))} placeholder="e.g. 77.2090" />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Operating Hours</label>
              <input className="form-control" value={resourceForm.operating_hours} onChange={e => setResourceForm(p => ({ ...p, operating_hours: e.target.value }))} placeholder="e.g. 24/7 or Mon-Sat 9AM-6PM" />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Description</label>
              <textarea className="form-control" rows={3} value={resourceForm.description} onChange={e => setResourceForm(p => ({ ...p, description: e.target.value }))} placeholder="Brief description..." style={{ resize: 'vertical' }} />
            </div>
          </div>
        </Modal>
      )}

      {/* ── Announcement Modal ─────────────────────────────────────────────── */}
      {annModal && (
        <Modal
          title={editingAnn ? 'Edit Announcement' : 'Add Announcement'}
          onClose={() => setAnnModal(false)}
          footer={
            <>
              <button onClick={() => setAnnModal(false)} className="btn btn-outline">Cancel</button>
              <button onClick={saveAnn} className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editingAnn ? 'Update' : 'Add Announcement'}
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input className="form-control" value={annForm.title} onChange={e => setAnnForm(p => ({ ...p, title: e.target.value }))} placeholder="Announcement title" required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select className="form-control" value={annForm.category} onChange={e => setAnnForm(p => ({ ...p, category: e.target.value }))}>
                  {ANN_CATS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Event Date *</label>
                <input className="form-control" type="date" value={annForm.event_date} onChange={e => setAnnForm(p => ({ ...p, event_date: e.target.value }))} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea className="form-control" rows={3} value={annForm.description} onChange={e => setAnnForm(p => ({ ...p, description: e.target.value }))} placeholder="Event details..." style={{ resize: 'vertical' }} required />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-control" value={annForm.location} onChange={e => setAnnForm(p => ({ ...p, location: e.target.value }))} placeholder="Venue/Location" />
            </div>
            <div className="form-group">
              <label className="form-label">Organizer</label>
              <input className="form-control" value={annForm.organizer} onChange={e => setAnnForm(p => ({ ...p, organizer: e.target.value }))} placeholder="Organization name" />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
