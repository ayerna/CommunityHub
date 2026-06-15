-- Community Resource Hub India — Supabase Schema
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Resources Table
CREATE TABLE IF NOT EXISTS resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('hospitals', 'blood_banks', 'ambulance', 'pharmacies', 'ngos', 'helplines')),
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  availability_status TEXT NOT NULL DEFAULT 'available' CHECK (availability_status IN ('available', 'limited', 'unavailable')),
  description TEXT,
  latitude NUMERIC(10, 7),
  longitude NUMERIC(10, 7),
  operating_hours TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Announcements Table
CREATE TABLE IF NOT EXISTS announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('health_camp', 'blood_donation', 'volunteer', 'awareness')),
  event_date DATE NOT NULL,
  location TEXT,
  organizer TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS)
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Allow public read on resources" ON resources FOR SELECT USING (true);
CREATE POLICY "Allow public read on announcements" ON announcements FOR SELECT USING (true);

-- Authenticated write access (for admin)
CREATE POLICY "Allow authenticated insert on resources" ON resources FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update on resources" ON resources FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete on resources" ON resources FOR DELETE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert on announcements" ON announcements FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update on announcements" ON announcements FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete on announcements" ON announcements FOR DELETE USING (auth.role() = 'authenticated');

-- ===========================
-- SEED DATA
-- ===========================

-- Resources Seed Data
INSERT INTO resources (name, category, city, address, phone, availability_status, description, latitude, longitude, operating_hours) VALUES
-- Hospitals
('AIIMS Delhi', 'hospitals', 'New Delhi', 'Sri Aurobindo Marg, Ansari Nagar, New Delhi, Delhi 110029', '011-26588500', 'available', 'All India Institute of Medical Sciences is a premier public medical university and hospital in New Delhi.', 28.5672, 77.2100, '24/7 Emergency Services'),
('Safdarjung Hospital', 'hospitals', 'New Delhi', 'Ansari Nagar West, New Delhi, Delhi 110029', '011-26730000', 'available', 'One of the largest government hospitals in India with multiple specialty departments.', 28.5684, 77.2090, '24/7 Emergency Services'),
('King Edward Memorial Hospital', 'hospitals', 'Mumbai', 'Acharya Donde Marg, Parel, Mumbai, Maharashtra 400012', '022-24136051', 'available', 'Major public teaching hospital affiliated with Seth GS Medical College.', 19.0022, 72.8417, '24/7 Emergency Services'),
('Rajiv Gandhi Government General Hospital', 'hospitals', 'Chennai', 'Park Town, Chennai, Tamil Nadu 600003', '044-25305000', 'available', 'One of the oldest and largest government hospitals in Chennai.', 13.0827, 80.2707, '24/7 Emergency Services'),
('Bangalore General Hospital', 'hospitals', 'Bengaluru', 'Fort Road, Krishnarajendra Market, Bengaluru, Karnataka 560002', '080-22868888', 'available', 'Government general hospital serving the people of Bengaluru.', 12.9716, 77.5946, '24/7 Emergency Services'),

-- Blood Banks
('Indian Red Cross Blood Bank Delhi', 'blood_banks', 'New Delhi', '1 Red Cross Road, New Delhi, Delhi 110001', '011-23716441', 'available', 'Primary blood bank operated by Indian Red Cross Society providing safe blood to patients in need.', 28.6315, 77.2167, 'Mon-Sat 8:00 AM - 8:00 PM'),
('Tata Memorial Blood Bank', 'blood_banks', 'Mumbai', 'Dr Ernest Borges Road, Parel, Mumbai, Maharashtra 400012', '022-24177000', 'available', 'Blood bank associated with Tata Memorial Centre for cancer patients.', 19.0040, 72.8419, 'Mon-Sat 8:00 AM - 6:00 PM'),
('Rotary Blood Bank Chennai', 'blood_banks', 'Chennai', '4, Cenotaph Road, Teynampet, Chennai, Tamil Nadu 600018', '044-24333800', 'limited', 'Volunteer-driven blood bank with regular donation drives across the city.', 13.0418, 80.2541, 'Mon-Sat 9:00 AM - 5:00 PM'),

-- Ambulance Services
('Delhi Emergency Ambulance Service', 'ambulance', 'New Delhi', 'CATS Headquarters, New Delhi, Delhi', '102', 'available', 'Government-operated centralized ambulance trauma services available 24/7 across Delhi.', 28.6139, 77.2090, '24/7 Emergency'),
('MEMS Mumbai', 'ambulance', 'Mumbai', 'Municipal Emergency Medical Services, Mumbai, Maharashtra', '1916', 'available', 'Municipal Emergency Medical Services providing free ambulance service across Mumbai.', 19.0760, 72.8777, '24/7 Emergency'),
('108 Ambulance Service Karnataka', 'ambulance', 'Bengaluru', 'GVK EMRI, Bengaluru, Karnataka', '108', 'available', 'Emergency response service providing ambulances, police and fire services across Karnataka.', 12.9716, 77.5946, '24/7 Emergency'),

-- Pharmacies
('Jan Aushadhi Kendra Delhi', 'pharmacies', 'New Delhi', 'Connaught Place, New Delhi, Delhi 110001', '011-23417839', 'available', 'Government-run pharmacy providing generic medicines at affordable prices under PM Jan Aushadhi Scheme.', 28.6304, 77.2177, 'Mon-Sat 9:00 AM - 9:00 PM'),
('Apollo Pharmacy Mumbai', 'pharmacies', 'Mumbai', 'Andheri West, Mumbai, Maharashtra 400053', '022-26710000', 'available', 'Large pharmacy chain with wide range of medicines and healthcare products.', 19.1136, 72.8697, '24/7'),
('Medplus Chennai', 'pharmacies', 'Chennai', 'Anna Nagar, Chennai, Tamil Nadu 600040', '044-45006655', 'available', 'Pharmacy chain offering quality medicines and healthcare products at competitive prices.', 13.0850, 80.2101, '8:00 AM - 10:00 PM'),

-- NGOs
('HelpAge India', 'ngos', 'New Delhi', 'C-14 Qutub Institutional Area, New Delhi, Delhi 110016', '011-41688955', 'available', 'Leading charity working for welfare of underprivileged elderly people across India.', 28.5355, 77.1866, 'Mon-Fri 9:00 AM - 6:00 PM'),
('CRY - Child Rights and You', 'ngos', 'Mumbai', 'Mode Of Charities, 28 Shivaji Nagar, Mumbai, Maharashtra 400019', '022-23063647', 'available', 'NGO working to ensure a healthy and happy childhood for all children in India.', 18.9220, 72.8347, 'Mon-Fri 9:00 AM - 6:00 PM'),
('Smile Foundation', 'ngos', 'New Delhi', '11/5, 1st Floor, Shanti Niketan, Chanakyapuri, New Delhi, Delhi 110021', '011-43123700', 'available', 'Works for education, healthcare and livelihood support for underprivileged children and families.', 28.5975, 77.1695, 'Mon-Fri 9:00 AM - 6:00 PM'),

-- Helplines
('National Emergency Number', 'helplines', 'All India', 'National Emergency Response Centre', '112', 'available', 'Single emergency number for Police, Ambulance, and Fire services across India.', 28.6139, 77.2090, '24/7'),
('Women Helpline', 'helplines', 'All India', 'Ministry of Women and Child Development', '1091', 'available', 'Dedicated helpline for women in distress and emergency situations.', 28.6139, 77.2090, '24/7'),
('Childline India', 'helplines', 'All India', 'Childline India Foundation, Mumbai', '1098', 'available', 'Emergency phone service for children in need of care and protection.', 28.6139, 77.2090, '24/7');

-- Announcements Seed Data
INSERT INTO announcements (title, description, category, event_date, location, organizer) VALUES
('Free Health Camp - Diabetes Screening', 'Free blood sugar testing and diabetes consultation available for all citizens. Bring your Aadhaar card for registration. Expert doctors from AIIMS will be present.', 'health_camp', '2026-06-25', 'Lajpat Nagar Community Centre, New Delhi', 'Delhi Health Department'),
('Blood Donation Drive - Give Life!', 'Join us for a community blood donation drive. Every donation can save up to 3 lives. Free refreshments and health checkup for all donors. Walk-in registrations welcome.', 'blood_donation', '2026-06-20', 'Red Cross Bhavan, Mumbai', 'Indian Red Cross Society'),
('Flood Relief Volunteer Registration', 'Volunteers needed for flood relief operations in affected districts. Training will be provided. Volunteers will receive certificates from NDMA.', 'volunteer', '2026-06-18', 'District Collector Office, Chennai', 'NDMA & State Disaster Management'),
('COVID-19 Booster Vaccination Drive', 'Free COVID-19 booster dose available for all eligible citizens. Carry your vaccination certificate. No prior appointment needed.', 'health_camp', '2026-06-22', 'City Vaccination Centre, Bengaluru', 'Karnataka Health Department'),
('Tree Plantation Awareness Drive', 'Join the Green India Mission by planting trees in your locality. Saplings will be provided free of cost. Help combat climate change.', 'awareness', '2026-06-28', 'Cubbon Park, Bengaluru', 'Forest Department Karnataka'),
('Mental Health Awareness Workshop', 'Free workshop on mental health, stress management and mindfulness. Open to all age groups. Expert psychologists and counselors will be present.', 'awareness', '2026-07-01', 'Gandhi Bhavan, Hyderabad', 'iCall - TISS'),
('Eye Care Free Checkup Camp', 'Free eye examination and corrective glasses for BPL card holders. Cataract surgeries will be scheduled for eligible patients.', 'health_camp', '2026-07-05', 'Municipal Corporation Hall, Pune', 'Lions Club International'),
('Community Cleanup Volunteer Drive', 'Volunteers needed for Swachh Bharat cleanliness drive in the neighborhood. Cleaning materials will be provided. Certificate of participation will be issued.', 'volunteer', '2026-06-21', 'Sector 22, Chandigarh', 'Swachh Bharat Mission');
