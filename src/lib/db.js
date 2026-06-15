import { supabase } from './supabase';
import { MOCK_RESOURCES, MOCK_ANNOUNCEMENTS } from './mockData';

const isSupabaseConfigured = () => {
  const url = import.meta.env.VITE_SUPABASE_URL;
  return url && url !== 'https://your-project-id.supabase.co';
};

// ─── RESOURCES ──────────────────────────────────────────────────────────────

export async function getResources({ search = '', category = '', city = '' } = {}) {
  if (!isSupabaseConfigured()) {
    let data = [...MOCK_RESOURCES];
    if (search) data = data.filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.description?.toLowerCase().includes(search.toLowerCase()));
    if (category) data = data.filter(r => r.category === category);
    if (city) data = data.filter(r => r.city === city);
    return { data, error: null };
  }

  let query = supabase.from('resources').select('*').order('name');
  if (search) query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
  if (category) query = query.eq('category', category);
  if (city) query = query.ilike('city', `%${city}%`);
  return await query;
}

export async function getResourceById(id) {
  if (!isSupabaseConfigured()) {
    const resource = MOCK_RESOURCES.find(r => r.id === id);
    return { data: resource || null, error: resource ? null : { message: 'Not found' } };
  }
  const { data, error } = await supabase.from('resources').select('*').eq('id', id).single();
  return { data, error };
}

export async function createResource(resource) {
  if (!isSupabaseConfigured()) {
    const newResource = { ...resource, id: String(Date.now()), created_at: new Date().toISOString() };
    MOCK_RESOURCES.push(newResource);
    return { data: newResource, error: null };
  }
  return await supabase.from('resources').insert(resource).select().single();
}

export async function updateResource(id, updates) {
  if (!isSupabaseConfigured()) {
    const idx = MOCK_RESOURCES.findIndex(r => r.id === id);
    if (idx !== -1) MOCK_RESOURCES[idx] = { ...MOCK_RESOURCES[idx], ...updates };
    return { data: MOCK_RESOURCES[idx], error: null };
  }
  return await supabase.from('resources').update(updates).eq('id', id).select().single();
}

export async function deleteResource(id) {
  if (!isSupabaseConfigured()) {
    const idx = MOCK_RESOURCES.findIndex(r => r.id === id);
    if (idx !== -1) MOCK_RESOURCES.splice(idx, 1);
    return { error: null };
  }
  return await supabase.from('resources').delete().eq('id', id);
}

export async function getResourceStats() {
  if (!isSupabaseConfigured()) {
    const cities = [...new Set(MOCK_RESOURCES.map(r => r.city))];
    const categories = [...new Set(MOCK_RESOURCES.map(r => r.category))];
    return {
      total: MOCK_RESOURCES.length,
      cities: cities.length,
      categories: categories.length,
      available: MOCK_RESOURCES.filter(r => r.availability_status === 'available').length,
    };
  }
  const { data } = await supabase.from('resources').select('city, category, availability_status');
  return {
    total: data?.length || 0,
    cities: new Set(data?.map(r => r.city)).size,
    categories: new Set(data?.map(r => r.category)).size,
    available: data?.filter(r => r.availability_status === 'available').length || 0,
  };
}

export function getUniqueCities() {
  if (!isSupabaseConfigured()) {
    return [...new Set(MOCK_RESOURCES.map(r => r.city))].sort();
  }
  return [];
}

// ─── ANNOUNCEMENTS ───────────────────────────────────────────────────────────

export async function getAnnouncements({ category = '' } = {}) {
  if (!isSupabaseConfigured()) {
    let data = [...MOCK_ANNOUNCEMENTS].sort((a, b) => new Date(a.event_date) - new Date(b.event_date));
    if (category) data = data.filter(a => a.category === category);
    return { data, error: null };
  }
  let query = supabase.from('announcements').select('*').order('event_date');
  if (category) query = query.eq('category', category);
  return await query;
}

export async function createAnnouncement(announcement) {
  if (!isSupabaseConfigured()) {
    const newItem = { ...announcement, id: String(Date.now()), created_at: new Date().toISOString() };
    MOCK_ANNOUNCEMENTS.push(newItem);
    return { data: newItem, error: null };
  }
  return await supabase.from('announcements').insert(announcement).select().single();
}

export async function updateAnnouncement(id, updates) {
  if (!isSupabaseConfigured()) {
    const idx = MOCK_ANNOUNCEMENTS.findIndex(a => a.id === id);
    if (idx !== -1) MOCK_ANNOUNCEMENTS[idx] = { ...MOCK_ANNOUNCEMENTS[idx], ...updates };
    return { data: MOCK_ANNOUNCEMENTS[idx], error: null };
  }
  return await supabase.from('announcements').update(updates).eq('id', id).select().single();
}

export async function deleteAnnouncement(id) {
  if (!isSupabaseConfigured()) {
    const idx = MOCK_ANNOUNCEMENTS.findIndex(a => a.id === id);
    if (idx !== -1) MOCK_ANNOUNCEMENTS.splice(idx, 1);
    return { error: null };
  }
  return await supabase.from('announcements').delete().eq('id', id);
}

// ─── AUTH ────────────────────────────────────────────────────────────────────

export async function adminLogin(email, password) {
  if (email === 'admin@community.gov.in' && password === 'Admin@1234') {
    sessionStorage.setItem('admin_session', JSON.stringify({ email }));
    return { data: { user: { email } }, error: null };
  }
  
  if (!isSupabaseConfigured()) {
    return { data: null, error: { message: 'Invalid credentials' } };
  }
  return await supabase.auth.signInWithPassword({ email, password });
}

export async function adminLogout() {
  sessionStorage.removeItem('admin_session');
  if (isSupabaseConfigured()) {
    return await supabase.auth.signOut();
  }
  return { error: null };
}

export async function getAdminSession() {
  if (!isSupabaseConfigured()) {
    const stored = sessionStorage.getItem('admin_session');
    return { data: { session: stored ? JSON.parse(stored) : null } };
  }
  return await supabase.auth.getSession();
}
