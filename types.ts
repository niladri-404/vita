
export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  PATIENT = 'PATIENT',
  STAFF = 'STAFF'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  specialization?: string;
  status?: 'ACTIVE' | 'INACTIVE';
}

export interface Vitals {
  heartRate: number;
  oxygenLevel: number;
  temperature: number;
  sleepHours: number;
  timestamp: string;
}

export interface Alert {
  id: string;
  patientId: string;
  patientName: string;
  type: 'CRITICAL' | 'WARNING' | 'EMERGENCY' | 'MAINTENANCE' | 'STOCK';
  message: string;
  timestamp: string;
  status: 'ACTIVE' | 'RESOLVED';
}

export interface Prescription {
  id: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  doctorName: string;
  date: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
}

export interface Medicine {
  id: string;
  name: string;
  stock: number;
  expiryDate: string;
  price: number;
}

export interface BillItem {
  description: string;
  amount: number;
  category: 'ROOM' | 'DOCTOR' | 'EQUIPMENT' | 'ICU' | 'MEDICINE';
}

export interface MedicineAdherence {
  totalDoses: number;
  takenDoses: number;
  missedDoses: number;
  adherencePercentage: number;
}

export interface Equipment {
  id: string;
  name: string;
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'OVERDUE';
  department: string;
  lastService: string;
}

export interface PatientRecord {
  id: string;
  name: string;
  age: number;
  vitals: Vitals[];
  prescriptions: Prescription[];
  diagnoses: string[];
  billItems: BillItem[];
  nurseId?: string;
  doctorId?: string;
  aiRiskScore?: number;
  adherence?: MedicineAdherence;
}

export interface AmbulanceEvent {
  id: string;
  patientId: string;
  patientName: string;
  timestamp: string;
  secondsRemaining: number;
  status: 'DISPATCHED' | 'REACHING_LOCATION' | 'PATIENT_PICKED_UP' | 'REACHING_HOSPITAL' | 'ARRIVED';
}
