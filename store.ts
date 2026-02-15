
import { UserRole, User, PatientRecord, Medicine, Alert, Appointment, Equipment } from './types';

export const INITIAL_USERS: User[] = [
  { id: '1', name: 'Dr. Niladri Sana', email: 'niladri@hospital.com', role: UserRole.DOCTOR, specialization: 'Cardiology', status: 'ACTIVE' },
  { id: '2', name: 'Vikram Singh', email: 'admin@hospital.com', role: UserRole.ADMIN, status: 'ACTIVE' },
  { id: '3', name: 'Hrishik Nandi', email: 'hrishik@patient.com', role: UserRole.PATIENT, status: 'ACTIVE' },
  { id: '4', name: 'Nurse Meera', email: 'meera@hospital.com', role: UserRole.NURSE, status: 'ACTIVE' },
  { id: '5', name: 'Rahul Kumar', email: 'rahul@hospital.com', role: UserRole.STAFF, status: 'ACTIVE' }
];

export const INITIAL_EQUIPMENT: Equipment[] = [
  { id: 'E1', name: 'Ventilator V-402', status: 'IN_USE', department: 'ICU', lastService: '2024-01-10' },
  { id: 'E2', name: 'MRI Scanner Sigma', status: 'AVAILABLE', department: 'Radiology', lastService: '2023-11-15' },
  { id: 'E3', name: 'ECG Monitor X', status: 'OVERDUE', department: 'Cardiology', lastService: '2023-08-05' },
  { id: 'E4', name: 'Infusion Pump', status: 'MAINTENANCE', department: 'General Ward', lastService: '2024-03-01' }
];

export const INITIAL_MEDICINES: Medicine[] = [
  { id: 'm1', name: 'Amoxicillin', stock: 150, expiryDate: '2025-12-01', price: 20 },
  { id: 'm2', name: 'Lisinopril', stock: 12, expiryDate: '2025-05-15', price: 45 },
  { id: 'm3', name: 'Metformin', stock: 85, expiryDate: '2025-08-20', price: 30 }
];

export const INITIAL_PATIENTS: PatientRecord[] = [
  {
    id: '3',
    name: 'Hrishik Nandi',
    age: 45,
    vitals: [
      { heartRate: 72, oxygenLevel: 98, temperature: 98.6, sleepHours: 7, timestamp: new Date().toISOString() }
    ],
    prescriptions: [
      { id: 'p1', medicineName: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', doctorName: 'Dr. Niladri Sana', date: '2024-03-20' }
    ],
    diagnoses: ['Hypertension'],
    billItems: [
      { description: 'Room Charges', amount: 5000, category: 'ROOM' },
      { description: 'Consultation Fee', amount: 1500, category: 'DOCTOR' },
      { description: 'ICU Monitoring', amount: 3500, category: 'ICU' },
      { description: 'Medications', amount: 1200, category: 'MEDICINE' }
    ],
    nurseId: '4',
    doctorId: '1'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: 'a1', doctorId: '1', doctorName: 'Dr. Niladri Sana', patientId: '3', patientName: 'Hrishik Nandi', date: '2024-03-25', time: '10:00 AM', status: 'CONFIRMED' }
];

export const INITIAL_ALERTS: Alert[] = [
  { id: 'al-1', patientId: '3', patientName: 'Hrishik Nandi', type: 'STOCK', message: 'Low Medicine Stock: Lisinopril', timestamp: new Date().toISOString(), status: 'ACTIVE' }
];
