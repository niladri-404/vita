
/**
 * BACKEND LOGIC & MOCK DATABASE
 * VitaSync Hospital System - Multi-Hospital Core
 */

// 1. HOSPITAL DATABASE
export let hospitals = {
  kolkata: {
    name: "VitaSync Kolkata Hub",
    totalBeds: 25,
    occupiedBeds: 12,
    doctors: 18,
    revenue: 850000,
    alerts: 3,
    status: 'Optimal'
  },
  delhi: {
    name: "VitaSync Delhi Hub",
    totalBeds: 40,
    occupiedBeds: 30,
    doctors: 25,
    revenue: 1250000,
    alerts: 6,
    status: 'Near Capacity'
  },
  mumbai: {
    name: "VitaSync Mumbai Hub",
    totalBeds: 35,
    occupiedBeds: 20,
    doctors: 22,
    revenue: 990000,
    alerts: 4,
    status: 'Optimal'
  }
};

export let currentHospitalKey = "kolkata";

// Added missing medicines export for AdminDashboard logic
export let medicines = [
  { id: 'm1', name: 'Amoxicillin', stock: 150, expiryDate: '2025-12-01', price: 20 },
  { id: 'm2', name: 'Lisinopril', stock: 12, expiryDate: '2025-05-15', price: 45 },
  { id: 'm3', name: 'Metformin', stock: 85, expiryDate: '2025-08-20', price: 30 }
];

// Added missing alerts export for AdminDashboard logic
export let alerts = [
  { id: 'al-1', patientId: '3', patientName: 'Hrishik Nandi', type: 'STOCK', message: 'Low Medicine Stock: Lisinopril', timestamp: new Date().toISOString(), status: 'ACTIVE' }
];

// Added internal patients data for management analytics
export let patientsData = [
  { id: '3', name: 'Hrishik Nandi', age: 45, riskScore: 85, oxygen: 94, status: 'Stable' },
  { id: '10', name: 'Arjun Das', age: 62, riskScore: 92, oxygen: 89, status: 'Critical' },
  { id: '11', name: 'Sita Ram', age: 55, riskScore: 75, oxygen: 96, status: 'Stable' }
];

// Added missing management summary function
export const getManagementSummary = () => {
  return {
    total: patientsData.length,
    critical: patientsData.filter(p => p.riskScore > 80).length,
    doctorCount: hospitals[currentHospitalKey].doctors
  };
};

// Added missing ICU priority ranking function
export const rankICUPriority = () => {
  return [...patientsData].sort((a, b) => b.riskScore - a.riskScore);
};

// Added missing revenue report function
export const getRevenueReport = () => {
  const h = hospitals[currentHospitalKey];
  return {
    doctorFees: h.revenue * 0.3,
    icuCharges: h.revenue * 0.5,
    roomCharges: h.revenue * 0.2,
    grandTotal: h.revenue
  };
};

// Added missing ICU bed data function
export const getICUBedData = () => {
  const h = hospitals[currentHospitalKey];
  const percentage = Math.round((h.occupiedBeds / h.totalBeds) * 100);
  return {
    totalBeds: h.totalBeds,
    occupiedBeds: h.occupiedBeds,
    available: h.totalBeds - h.occupiedBeds,
    percentage: percentage,
    statusText: percentage > 80 ? 'Critical' : 'Normal',
    statusColorClass: percentage > 80 ? 'bg-rose-500' : 'bg-emerald-500'
  };
};

// Added missing discharge patient function
export const dischargePatient = (id) => {
  patientsData = patientsData.filter(p => p.id !== id);
  if (hospitals[currentHospitalKey].occupiedBeds > 0) {
    hospitals[currentHospitalKey].occupiedBeds--;
  }
};

// Added missing stock status helper
export const getStockStatus = (stock) => {
  if (stock < 10) return { label: 'CRITICAL', color: 'text-rose-600 border-rose-100 bg-rose-50' };
  if (stock < 50) return { label: 'LOW', color: 'text-amber-600 border-amber-100 bg-amber-50' };
  return { label: 'STABLE', color: 'text-emerald-600 border-emerald-100 bg-emerald-50' };
};

// Added missing medicine stock update function
export const updateMedicineStock = (id, delta) => {
  const m = medicines.find(med => med.id === id);
  if (m) {
    m.stock = Math.max(0, m.stock + delta);
  }
};

// Added missing alert resolution function
export const resolveAlert = (id) => {
  const a = alerts.find(alt => alt.id === id);
  if (a) {
    a.status = 'RESOLVED';
  }
};

// 2. MEDICINE ADHERENCE DATA
export let medicineAdherenceData = [
  {
    id: 1,
    name: "Paracetamol",
    dosage: "500mg",
    frequency: "2 times/day",
    takenToday: false
  },
  {
    id: 2,
    name: "Azithromycin",
    dosage: "250mg",
    frequency: "1 time/day",
    takenToday: false
  },
  {
    id: 3,
    name: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    takenToday: false
  }
];

// Theme System Initialization
const applyTheme = (theme) => {
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
};

// Immediately apply theme from storage to avoid flash
const savedTheme = localStorage.getItem('vitasync-theme');
applyTheme(savedTheme);

// Multi-Hospital logic...
export const switchHospital = (hospitalId) => {
  const key = hospitalId.toLowerCase();
  if (hospitals[key]) {
    currentHospitalKey = key;
    updateHospitalUI();
    return hospitals[key];
  }
  return null;
};

export const updateHospitalUI = () => {
  const h = hospitals[currentHospitalKey];
  if (!h) return;

  const elements = {
    hospitalName: h.name,
    hospitalBeds: `${h.totalBeds - h.occupiedBeds} / ${h.totalBeds}`,
    hospitalDoctors: h.doctors,
    hospitalRevenue: `₹${(h.revenue / 1000).toFixed(1)}k`,
    hospitalAlerts: h.alerts
  };

  Object.entries(elements).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('animate-fade-in');
      void el.offsetWidth;
      el.innerText = value;
      el.classList.add('animate-fade-in');
    }
  });
};

// 3. MEDICINE ADHERENCE FUNCTIONS
export const calculateAdherence = () => {
  const total = medicineAdherenceData.length;
  const taken = medicineAdherenceData.filter(m => m.takenToday).length;
  const percentage = Math.round((taken / total) * 100);

  const percentEl = document.getElementById('adherencePercentage');
  if (percentEl) {
    percentEl.innerText = `${percentage}%`;
  }

  const statusEl = document.getElementById('adherenceStatus');
  if (statusEl) {
    let label = 'Poor';
    let colorClass = 'bg-rose-50 text-rose-600 border-rose-100';

    if (percentage >= 80) {
      label = 'Excellent';
      colorClass = 'bg-emerald-50 text-emerald-600 border-emerald-100';
    } else if (percentage >= 50) {
      label = 'Moderate';
      colorClass = 'bg-amber-50 text-amber-600 border-amber-100';
    }

    statusEl.innerText = `${label} Protocol`;
    statusEl.className = `px-8 py-2.5 rounded-2xl border text-[11px] font-black uppercase tracking-widest italic shadow-sm ${colorClass}`;
  }
};

export const renderMedicineTable = () => {
  const table = document.getElementById('medicineTable');
  if (!table) return;
  
  const tbody = table.querySelector('tbody');
  if (!tbody) return;

  tbody.innerHTML = medicineAdherenceData.map(m => `
    <tr class="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors group">
      <td class="py-5 px-4">
        <p class="font-black text-slate-800 text-sm italic">${m.name}</p>
        <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-0.5">System Regimen Node</p>
      </td>
      <td class="py-5 px-4 font-black text-slate-600 text-[11px] uppercase tracking-widest">${m.dosage}</td>
      <td class="py-5 px-4 font-black text-slate-600 text-[11px] uppercase tracking-widest">${m.frequency}</td>
      <td class="py-5 px-4">
        <span class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest italic ${m.takenToday ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-50 text-slate-400 border border-slate-100'}">
          ${m.takenToday ? 'Taken' : 'Pending'}
        </span>
      </td>
      <td class="py-5 px-4 text-right">
        <button 
          onclick="window.markMedicineTaken(${m.id})"
          ${m.takenToday ? 'disabled' : ''}
          class="flex items-center gap-2 ml-auto ${m.takenToday ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white'} px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-sm border border-blue-100"
        >
          ${m.takenToday ? 'Taken' : '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle-2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg> Mark Taken'}
        </button>
      </td>
    </tr>
  `).join('');
};

window.markMedicineTaken = (id) => {
  const medicine = medicineAdherenceData.find(m => m.id === id);
  if (medicine && !medicine.takenToday) {
    medicine.takenToday = true;
    renderMedicineTable();
    calculateAdherence();
  }
};

export const resetAdherenceDaily = () => {
  medicineAdherenceData.forEach(m => m.takenToday = false);
  renderMedicineTable();
  calculateAdherence();
};

window.resetAdherenceDaily = resetAdherenceDaily;

// 4. AI DOCTOR ASSISTANT FUNCTIONS
const appendChatMessage = (sender, text, targetId = 'aiChatBox') => {
  const chatBox = document.getElementById(targetId);
  if (!chatBox) return;

  const isAI = sender === 'AI';
  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const messageHTML = isAI ? `
    <div class="flex items-start gap-4 animate-fade-in mb-4">
       <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
       </div>
       <div class="bg-white p-5 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm max-w-[80%]">
          <p class="text-sm font-medium text-slate-700 leading-relaxed italic">${text}</p>
          <p class="text-[8px] font-black text-slate-400 uppercase mt-3 tracking-widest">AI &bull; ${timeStr}</p>
       </div>
    </div>
  ` : `
    <div class="flex items-start gap-4 flex-row-reverse animate-fade-in mb-4">
       <div class="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
       </div>
       <div class="bg-blue-600 p-5 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">
          <p class="text-sm font-medium text-white leading-relaxed italic">${text}</p>
          <p class="text-[8px] font-black text-blue-200 uppercase mt-3 tracking-widest">You &bull; ${timeStr}</p>
       </div>
    </div>
  `;

  chatBox.insertAdjacentHTML('beforeend', messageHTML);
  chatBox.scrollTop = chatBox.scrollHeight;
};

const getAiResponse = (query) => {
  const q = query.toLowerCase();
  
  // Real-time data simulation
  const hr = Math.round(72 + (Math.random() * 10 - 5));
  const o2 = Math.round(97 + (Math.random() * 3 - 1));
  const risk = 85; // Simulated constant risk for Hrishik

  if (q.includes("how am i")) {
    const riskLevel = risk > 80 ? 'Critical' : risk > 50 ? 'Moderate' : 'Low';
    return `Your current heart rate is ${hr} BPM and oxygen level is ${o2}%. Your risk level is ${riskLevel} (${risk}%). Based on these parameters, you are stable but under observation.`;
  }
  if (q.includes("fever")) {
    return "You may have elevated temperature. Monitor closely and stay hydrated.";
  }
  if (q.includes("oxygen")) {
    return "Healthy oxygen levels are above 95%. Please monitor regularly.";
  }
  if (q.includes("chest pain")) {
    return "Chest pain can be serious. Consider triggering emergency assistance immediately via the SOS button.";
  }
  if (q.includes("headache")) {
    return "Mild headaches may result from stress or dehydration. Please ensure you are resting and drinking enough fluids.";
  }
  if (q.includes("risk")) {
    return "Your current risk score is being evaluated in real-time by the AI Shield module. Please follow your prescribed protocol.";
  }

  return "Thank you for your message. Please continue monitoring your vitals and alert the medical team if you feel any discomfort.";
};

export const handleAiAssistantSendMessage = (type = 'standard') => {
  const inputId = type === 'standard' ? 'aiInput' : 'floatingAiInput';
  const chatBoxId = type === 'standard' ? 'aiChatBox' : 'floatingAiChatBox';
  
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;
  
  const text = inputEl.value.trim();
  if (!text) return; // Prevent empty input

  // 1. Clear input field immediately
  inputEl.value = '';

  // 2. Display user message
  appendChatMessage('USER', text, chatBoxId);

  // 3. Simulate thinking delay and display AI response
  setTimeout(() => {
    const response = getAiResponse(text);
    appendChatMessage('AI', response, chatBoxId);
  }, 1000);
};

window.handleAiAssistantSendMessage = handleAiAssistantSendMessage;

// Universal click listener
document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('#themeToggleBtn');
    if (toggleBtn) {
        const isDark = document.body.classList.toggle('dark-mode');
        const theme = isDark ? 'dark' : 'light';
        localStorage.setItem('vitasync-theme', theme);
        window.dispatchEvent(new CustomEvent('vitasync-theme-toggle', { detail: { theme: theme } }));
    }

    // Standard Chat Send
    const aiSendBtn = e.target.closest('#aiSendBtn');
    if (aiSendBtn) {
        handleAiAssistantSendMessage('standard');
    }

    // Floating Chat Send
    const floatingAiSendBtn = e.target.closest('#floatingAiSendBtn');
    if (floatingAiSendBtn) {
        handleAiAssistantSendMessage('floating');
    }
});

// Universal key listener for Enter key support
document.addEventListener('keydown', (e) => {
    if (e.target.id === 'aiInput' && e.key === 'Enter') {
        handleAiAssistantSendMessage('standard');
    }
    if (e.target.id === 'floatingAiInput' && e.key === 'Enter') {
        handleAiAssistantSendMessage('floating');
    }
});

// INITIALIZATION
window.addEventListener('load', () => {
  updateHospitalUI();
  setTimeout(() => {
    renderMedicineTable();
    calculateAdherence();
  }, 500);
});
