export interface Bed {
  id: string;
  number: string;
  ward: string;
  status: 'available' | 'occupied' | 'cleaning';
  patientName?: string;
  lastUpdated: string;
}

export interface Patient {
  id: string;
  name: string;
  token: string;
  department: Department;
  status: 'waiting' | 'consulting' | 'completed';
  estimatedWaitTime: number; // in minutes
  createdAt: string;
  doctorId?: string;
  appointmentTime?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: Department;
  hospital: string;
  location: string;
  rating: number;
  available: boolean;
  nextSlot: string;
}

export type BedStatus = 'available' | 'occupied' | 'cleaning';
export type Department = 'General' | 'ICU' | 'Emergency' | 'Surgery' | 'Pediatrics' | 'Cardiology';

export const initialBeds: Bed[] = [
  { id: '1', number: 'G-101', ward: 'General', status: 'available', lastUpdated: new Date().toISOString() },
  { id: '2', number: 'G-102', ward: 'General', status: 'occupied', patientName: 'John Doe', lastUpdated: new Date().toISOString() },
  { id: '3', number: 'I-201', ward: 'ICU', status: 'available', lastUpdated: new Date().toISOString() },
  { id: '4', number: 'E-301', ward: 'Emergency', status: 'cleaning', lastUpdated: new Date().toISOString() },
  { id: '5', number: 'S-401', ward: 'Surgery', status: 'occupied', patientName: 'Sarah Smith', lastUpdated: new Date().toISOString() },
];

export const initialPatients: Patient[] = [
  { id: '101', name: 'Alice Walker', token: 'GEN-001', department: 'General', status: 'waiting', estimatedWaitTime: 15, createdAt: new Date().toISOString() },
  { id: '102', name: 'Bob Johnson', token: 'SUR-001', department: 'Surgery', status: 'consulting', estimatedWaitTime: 0, createdAt: new Date().toISOString() },
];

export const doctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Sameer Varma', specialty: 'General', hospital: 'City Care Hospital', location: 'Downtown', rating: 4.8, available: true, nextSlot: '10:00 AM' },
  { id: 'd2', name: 'Dr. Anjali Gupta', specialty: 'Cardiology', hospital: 'Metro Heart Institute', location: 'Midtown', rating: 4.9, available: true, nextSlot: '11:30 AM' },
  { id: 'd3', name: 'Dr. Rajesh Khanna', specialty: 'Pediatrics', hospital: 'Little Stars Clinic', location: 'Uptown', rating: 4.7, available: false, nextSlot: 'Tomorrow' },
  { id: 'd4', name: 'Dr. Priya Sharma', specialty: 'Surgery', hospital: 'City Care Hospital', location: 'Downtown', rating: 4.9, available: true, nextSlot: '02:00 PM' },
  { id: 'd5', name: 'Dr. Vikram Seth', specialty: 'Emergency', hospital: 'Apex Trauma Center', location: 'North District', rating: 4.6, available: true, nextSlot: 'Now' },
  { id: 'd6', name: 'Dr. Meera Iyer', specialty: 'ICU', hospital: 'Metro Heart Institute', location: 'Midtown', rating: 4.8, available: true, nextSlot: '01:00 PM' },
];
