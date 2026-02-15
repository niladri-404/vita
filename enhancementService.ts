
import { PatientRecord, Vitals, MedicineAdherence, BillItem } from './types';

/**
 * FEATURE 1: PREDICTIVE HEALTH RISK SCORE
 */
export const calculateRiskScore = (vitals: Vitals): number => {
  try {
    if (!vitals) return 0;
    let score = 0;
    if (vitals.heartRate > 120 || vitals.heartRate < 50) score += 35;
    else if (vitals.heartRate > 100 || vitals.heartRate < 60) score += 15;
    if (vitals.oxygenLevel < 90) score += 45;
    else if (vitals.oxygenLevel < 94) score += 20;
    if (vitals.temperature > 103 || vitals.temperature < 95) score += 30;
    else if (vitals.temperature > 101 || vitals.temperature < 96) score += 10;
    return Math.min(100, score);
  } catch (error) {
    return 0;
  }
};

/**
 * FEATURE 2: ICU PRIORITY SYSTEM (SORTING LOGIC)
 * Ranking based on: Risk Score (DESC), Oxygen (ASC), Age (DESC)
 */
export const generateICUPriorityList = (patients: PatientRecord[]): PatientRecord[] => {
  try {
    return [...patients].sort((a, b) => {
      const lastA = a.vitals[a.vitals.length - 1];
      const lastB = b.vitals[b.vitals.length - 1];
      
      // 1. Risk Score Primary
      if ((b.aiRiskScore || 0) !== (a.aiRiskScore || 0)) {
        return (b.aiRiskScore || 0) - (a.aiRiskScore || 0);
      }
      // 2. Oxygen Level Secondary
      if (lastA.oxygenLevel !== lastB.oxygenLevel) {
        return lastA.oxygenLevel - lastB.oxygenLevel;
      }
      // 3. Age Tertiary
      return b.age - a.age;
    });
  } catch (error) {
    return patients;
  }
};

/**
 * FEATURE 3: MEDICINE ADHERENCE CALCULATION
 */
// Added missing calculateAdherence function to resolve import error in App.tsx
export const calculateAdherence = (current?: MedicineAdherence): MedicineAdherence => {
  const base = current || { totalDoses: 20, takenDoses: 18, missedDoses: 2, adherencePercentage: 90 };
  
  // Simulate adherence updates over time
  const isDoseEvent = Math.random() > 0.95;
  if (!isDoseEvent) return base;

  const isMissed = Math.random() > 0.9;
  const newTaken = isMissed ? base.takenDoses : base.takenDoses + 1;
  const newMissed = isMissed ? base.missedDoses + 1 : base.missedDoses;
  const newTotal = newTaken + newMissed;
  
  return {
    totalDoses: newTotal,
    takenDoses: newTaken,
    missedDoses: newMissed,
    adherencePercentage: Math.round((newTaken / newTotal) * 100)
  };
};

/**
 * REVENUE ANALYTICS
 */
export const calculateRevenueByCategory = (patients: PatientRecord[]) => {
  const summary: Record<string, number> = { ROOM: 0, DOCTOR: 0, EQUIPMENT: 0, ICU: 0, MEDICINE: 0 };
  patients.forEach(p => {
    p.billItems.forEach(item => {
      if (summary[item.category] !== undefined) {
        summary[item.category] += item.amount;
      }
    });
  });
  return Object.entries(summary).map(([name, value]) => ({ name, value }));
};
