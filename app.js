// Application Data
const appData = {
  hospitalStats: {
    totalDoctors: 11,
    sanctionedPosts: 23,
    villagesServed: 173,
    capacity: "50%"
  },
  doctors: [
    {id: 1, name: "Dr. Rajesh Kumar", specialty: "General Medicine", available: true, language: ["English", "Punjabi"]},
    {id: 2, name: "Dr. Priya Sharma", specialty: "Pediatrics", available: false, language: ["English", "Hindi"]},
    {id: 3, name: "Dr. Manpreet Singh", specialty: "Cardiology", available: true, language: ["Punjabi", "English"]},
    {id: 4, name: "Dr. Anjali Gupta", specialty: "Gynecology", available: true, language: ["English", "Hindi"]}
  ],
  medicines: [
    {name: "Paracetamol", availability: "In Stock", pharmacy: "Nabha Medical Store", price: "₹15"},
    {name: "Amoxicillin", availability: "Out of Stock", pharmacy: "City Pharmacy", price: "₹85"},
    {name: "Metformin", availability: "In Stock", pharmacy: "Health Plus", price: "₹120"},
    {name: "Aspirin", availability: "Limited Stock", pharmacy: "Care Pharmacy", price: "₹25"},
    {name: "Crocin", availability: "In Stock", pharmacy: "Nabha Medical Store", price: "₹20"},
    {name: "Azithromycin", availability: "In Stock", pharmacy: "City Pharmacy", price: "₹95"},
    {name: "Insulin", availability: "Limited Stock", pharmacy: "Health Plus", price: "₹350"}
  ],
  symptoms: [
    {category: "Fever", icon: "fas fa-thermometer-half", questions: ["Temperature above 100°F?", "Duration of fever?", "Associated symptoms?"]},
    {category: "Respiratory", icon: "fas fa-lungs", questions: ["Difficulty breathing?", "Cough with phlegm?", "Chest pain?"]},
    {category: "Digestive", icon: "fas fa-stomach", questions: ["Stomach pain?", "Nausea/Vomiting?", "Changes in appetite?"]}
  ]
};

// Language translations
const translations = {
  en: {
    app_name: "Nabha Telemedicine",
    home: "Home",
    emergency: "Emergency",
    welcome: "Welcome to Nabha Telemedicine Platform",
    hero_subtitle: "Quality healthcare accessible to all 173 villages in Nabha region",
    doctors_available: "Doctors Available",
    villages_served: "Villages Served",
    emergency_support: "Emergency Support",
    choose_role: "Choose Your Role",
    patient: "Patient",
    patient_desc: "Book consultations, check records",
    doctor: "Doctor",
    doctor_desc: "Manage consultations, patients",
    patient_login: "Patient Login",
    mobile_number: "Mobile Number",
    password: "Password",
    login: "Login",
    new_patient: "New patient?",
    register_here: "Register here",
    patient_dashboard: "Patient Dashboard",
    welcome_back: "Welcome back, ",
    logout: "Logout",
    book_consultation: "Book Consultation",
    book_consultation_desc: "Schedule appointment with doctors",
    health_records: "Health Records",
    health_records_desc: "View your medical history",
    medicine_checker: "Medicine Availability",
    medicine_checker_desc: "Check medicine stock in pharmacies",
    symptom_checker: "Symptom Checker",
    symptom_checker_desc: "AI-powered preliminary diagnosis",
    offline_mode: "Offline Mode - Limited features available",
    back: "Back",
    available_doctors: "Available Doctors",
    select_time: "Select Appointment Time",
    preferred_date: "Preferred Date",
    preferred_time: "Preferred Time",
    consultation_reason: "Reason for Consultation",
    book_appointment: "Book Appointment",
    recent_consultations: "Recent Consultations",
    prescriptions: "Prescriptions",
    search_medicines: "Search for medicines...",
    search: "Search",
    select_category: "Select Symptom Category",
    analysis_results: "Analysis Results",
    emergency_services: "Emergency Services",
    emergency_desc: "24/7 emergency medical support for critical situations",
    immediate_consultation: "Immediate Consultation",
    immediate_consultation_desc: "Connect with on-duty doctor right now",
    call_now: "Call Now",
    nabha_hospital: "Nabha Civil Hospital",
    hospital_contact: "Direct contact to hospital",
    contact_hospital: "Contact Hospital",
    doctor_login: "Doctor Login",
    doctor_id: "Doctor ID",
    doctor_dashboard: "Doctor Dashboard",
    welcome_dr: "Welcome, Dr. ",
    todays_appointments: "Today's Appointments",
    video_consultation: "Video Consultation",
    video_connected: "Video consultation in progress...",
    end_call: "End Call",
    loading: "Loading...",
    available: "Available",
    unavailable: "Unavailable",
    in_stock: "In Stock",
    out_of_stock: "Out of Stock",
    limited_stock: "Limited Stock"
  },
  pa: {
    app_name: "ਨਭਾ ਟੈਲੀਮੈਡੀਸਿਨ",
    home: "ਘਰ",
    emergency: "ਐਮਰਜੈਂਸੀ",
    welcome: "ਨਭਾ ਟੈਲੀਮੈਡੀਸਿਨ ਪਲੈਟਫਾਰਮ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ",
    hero_subtitle: "ਨਭਾ ਖੇਤਰ ਦੇ ਸਾਰੇ 173 ਪਿੰਡਾਂ ਲਈ ਗੁਣਵੱਤਾ ਸਿਹਤ ਸੇਵਾ",
    doctors_available: "ਡਾਕਟਰ ਉਪਲਬਧ",
    villages_served: "ਸੇਵਾ ਕੀਤੇ ਪਿੰਡ",
    emergency_support: "ਐਮਰਜੈਂਸੀ ਸਹਾਇਤਾ",
    choose_role: "ਆਪਣੀ ਭੂਮਿਕਾ ਚੁਣੋ",
    patient: "ਮਰੀਜ਼",
    patient_desc: "ਸਲਾਹ ਬੁੱਕ ਕਰੋ, ਰਿਕਾਰਡ ਦੇਖੋ",
    doctor: "ਡਾਕਟਰ",
    doctor_desc: "ਸਲਾਹ ਅਤੇ ਮਰੀਜ਼ਾਂ ਦਾ ਪ੍ਰਬੰਧ",
    patient_login: "ਮਰੀਜ਼ ਲਾਗਇਨ",
    mobile_number: "ਮੋਬਾਈਲ ਨੰਬਰ",
    password: "ਪਾਸਵਰਡ",
    login: "ਲਾਗਇਨ",
    new_patient: "ਨਵਾਂ ਮਰੀਜ਼?",
    register_here: "ਇੱਥੇ ਰਜਿਸਟਰ ਕਰੋ",
    patient_dashboard: "ਮਰੀਜ਼ ਡੈਸ਼ਬੋਰਡ",
    welcome_back: "ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ, ",
    logout: "ਲਾਗਆਊਟ",
    book_consultation: "ਸਲਾਹ ਬੁੱਕ ਕਰੋ",
    book_consultation_desc: "ਡਾਕਟਰਾਂ ਨਾਲ ਮੁਲਾਕਾਤ ਤੈਅ ਕਰੋ",
    health_records: "ਸਿਹਤ ਰਿਕਾਰਡ",
    health_records_desc: "ਆਪਣਾ ਮੈਡੀਕਲ ਇਤਿਹਾਸ ਦੇਖੋ",
    medicine_checker: "ਦਵਾਈ ਦੀ ਉਪਲਬਧਤਾ",
    medicine_checker_desc: "ਫਾਰਮੇਸੀਆਂ ਵਿੱਚ ਦਵਾਈ ਸਟਾਕ ਦੇਖੋ",
    symptom_checker: "ਲੱਛਣ ਜਾਂਚਕਰਤਾ",
    symptom_checker_desc: "AI ਨਾਲ ਸ਼ੁਰੂਆਤੀ ਜਾਂਚ",
    offline_mode: "ਔਫਲਾਈਨ ਮੋਡ - ਸੀਮਤ ਸੁਵਿਧਾਵਾਂ ਉਪਲਬਧ",
    back: "ਪਿੱਛੇ",
    available_doctors: "ਉਪਲਬਧ ਡਾਕਟਰ",
    select_time: "ਮੁਲਾਕਾਤ ਦਾ ਸਮਾਂ ਚੁਣੋ",
    preferred_date: "ਤਰਜੀਹੀ ਤਾਰੀਖ",
    preferred_time: "ਤਰਜੀਹੀ ਸਮਾਂ",
    consultation_reason: "ਸਲਾਹ ਦਾ ਕਾਰਨ",
    book_appointment: "ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ",
    recent_consultations: "ਹਾਲ ਦੀਆਂ ਸਲਾਹਾਂ",
    prescriptions: "ਨੁਸਖੇ",
    search_medicines: "ਦਵਾਈਆਂ ਲਈ ਖੋਜੋ...",
    search: "ਖੋਜ",
    select_category: "ਲੱਛਣ ਸ਼ਰੇਣੀ ਚੁਣੋ",
    analysis_results: "ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜੇ",
    emergency_services: "ਐਮਰਜੈਂਸੀ ਸੇਵਾਵਾਂ",
    emergency_desc: "ਗੰਭੀਰ ਸਥਿਤੀਆਂ ਲਈ 24/7 ਐਮਰਜੈਂਸੀ ਮੈਡੀਕਲ ਸਹਾਇਤਾ",
    immediate_consultation: "ਤਤਕਾਲ ਸਲਾਹ",
    immediate_consultation_desc: "ਹੁਣੇ ਡਿਊਟੀ ਵਾਲੇ ਡਾਕਟਰ ਨਾਲ ਜੋੜੋ",
    call_now: "ਹੁਣੇ ਕਾਲ ਕਰੋ",
    nabha_hospital: "ਨਭਾ ਸਿਵਲ ਹਸਪਤਾਲ",
    hospital_contact: "ਹਸਪਤਾਲ ਨਾਲ ਸਿੱਧਾ ਸੰਪਰਕ",
    contact_hospital: "ਹਸਪਤਾਲ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
    doctor_login: "ਡਾਕਟਰ ਲਾਗਇਨ",
    doctor_id: "ਡਾਕਟਰ ਆਈਡੀ",
    doctor_dashboard: "ਡਾਕਟਰ ਡੈਸ਼ਬੋਰਡ",
    welcome_dr: "ਜੀ ਆਇਆਂ ਨੂੰ, ਡਾ. ",
    todays_appointments: "ਅੱਜ ਦੀਆਂ ਮੁਲਾਕਾਤਾਂ",
    video_consultation: "ਵੀਡੀਓ ਸਲਾਹ",
    video_connected: "ਵੀਡੀਓ ਸਲਾਹ ਜਾਰੀ ਹੈ...",
    end_call: "ਕਾਲ ਖਤਮ ਕਰੋ",
    loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
    available: "ਉਪਲਬਧ",
    unavailable: "ਅਣਉਪਲਬਧ",
    in_stock: "ਸਟਾਕ ਵਿੱਚ",
    out_of_stock: "ਸਟਾਕ ਖਤਮ",
    limited_stock: "ਸੀਮਤ ਸਟਾਕ"
  }
};

// Global state
let currentLanguage = 'en';
let currentUser = null;
let currentRole = null;
let selectedDoctor = null;
let symptomAnswers = {};
let currentQuestionIndex = 0;
let currentCategory = null;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
  showSection('home');
});

function initializeApp() {
  // Set default date for appointment booking
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateInput = document.getElementById('appointment-date');
  if (dateInput) {
    dateInput.min = tomorrow.toISOString().split('T')[0];
    dateInput.value = tomorrow.toISOString().split('T')[0];
  }

  // Initialize medicine search
  displayAllMedicines();
  
  // Initialize symptom categories
  displaySymptomCategories();
  
  // Simulate network status
  simulateNetworkStatus();
}

function setupEventListeners() {
  // Patient login form
  const patientLoginForm = document.getElementById('patient-login-form');
  if (patientLoginForm) {
    patientLoginForm.addEventListener('submit', handlePatientLogin);
  }

  // Doctor login form
  const doctorLoginForm = document.getElementById('doctor-login-form');
  if (doctorLoginForm) {
    doctorLoginForm.addEventListener('submit', handleDoctorLogin);
  }

  // Appointment booking form
  const appointmentForm = document.getElementById('appointment-booking-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', handleAppointmentBooking);
  }

  // Medicine search
  const medicineSearch = document.getElementById('medicine-search');
  if (medicineSearch) {
    medicineSearch.addEventListener('input', debounce(searchMedicine, 300));
  }
}

// Language functions
function switchLanguage(lang) {
  currentLanguage = lang;
  updateLanguageButtons();
  translatePage();
}

function updateLanguageButtons() {
  const enBtn = document.getElementById('lang-en');
  const paBtn = document.getElementById('lang-pa');
  
  enBtn.classList.toggle('btn--primary', currentLanguage === 'en');
  enBtn.classList.toggle('btn--outline', currentLanguage !== 'en');
  
  paBtn.classList.toggle('btn--primary', currentLanguage === 'pa');
  paBtn.classList.toggle('btn--outline', currentLanguage !== 'pa');
}

function translatePage() {
  const elements = document.querySelectorAll('[data-translate]');
  elements.forEach(element => {
    const key = element.getAttribute('data-translate');
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
      element.textContent = translations[currentLanguage][key];
    }
  });

  // Update placeholders
  const placeholderElements = document.querySelectorAll('[data-translate-placeholder]');
  placeholderElements.forEach(element => {
    const key = element.getAttribute('data-translate-placeholder');
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
      element.placeholder = translations[currentLanguage][key];
    }
  });
}

// Navigation functions
function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.classList.remove('active');
  });
  
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update navigation based on section
  if (sectionId === 'patient-dashboard') {
    loadPatientDashboard();
  } else if (sectionId === 'doctor-dashboard') {
    loadDoctorDashboard();
  } else if (sectionId === 'book-consultation') {
    loadDoctors();
  } else if (sectionId === 'health-records') {
    loadHealthRecords();
  }
}

function selectRole(role) {
  currentRole = role;
  if (role === 'patient') {
    showSection('patient-auth');
  } else if (role === 'doctor') {
    showSection('doctor-auth');
  }
}

// Authentication functions
function handlePatientLogin(e) {
  e.preventDefault();
  const mobile = document.getElementById('patient-mobile').value;
  const password = document.getElementById('patient-password').value;
  
  if (mobile && password) {
    showLoading(true);
    setTimeout(() => {
      currentUser = {
        name: 'Rajesh Kumar',
        mobile: mobile,
        role: 'patient'
      };
      showLoading(false);
      showToast('Login successful!', 'success');
      showSection('patient-dashboard');
    }, 1500);
  }
}

function handleDoctorLogin(e) {
  e.preventDefault();
  const doctorId = document.getElementById('doctor-id').value;
  const password = document.getElementById('doctor-password').value;
  
  if (doctorId && password) {
    showLoading(true);
    setTimeout(() => {
      currentUser = {
        name: 'Dr. Rajesh Kumar',
        id: doctorId,
        role: 'doctor'
      };
      showLoading(false);
      showToast('Doctor login successful!', 'success');
      showSection('doctor-dashboard');
    }, 1500);
  }
}

function logout() {
  currentUser = null;
  currentRole = null;
  selectedDoctor = null;
  showToast('Logged out successfully', 'info');
  showSection('home');
}

// Dashboard functions
function loadPatientDashboard() {
  if (currentUser && currentUser.name) {
    const nameElement = document.getElementById('patient-name');
    if (nameElement) {
      nameElement.textContent = currentUser.name;
    }
  }
}

function loadDoctorDashboard() {
  if (currentUser && currentUser.name) {
    const nameElement = document.getElementById('doctor-name');
    if (nameElement) {
      nameElement.textContent = currentUser.name.replace('Dr. ', '');
    }
    loadDoctorAppointments();
  }
}

function loadDoctorAppointments() {
  const appointmentsContainer = document.getElementById('doctor-appointments');
  if (!appointmentsContainer) return;

  const mockAppointments = [
    {
      time: '09:00 AM',
      patient: 'Harpreet Singh',
      reason: 'Chest pain and breathing difficulty'
    },
    {
      time: '10:30 AM',
      patient: 'Manjeet Kaur',
      reason: 'Regular diabetes checkup'
    },
    {
      time: '02:00 PM',
      patient: 'Rajinder Kumar',
      reason: 'High blood pressure consultation'
    }
  ];

  appointmentsContainer.innerHTML = mockAppointments.map(appointment => `
    <div class="appointment-item">
      <div class="appointment-info">
        <div class="appointment-time">${appointment.time}</div>
        <div class="patient-name">${appointment.patient}</div>
        <div class="appointment-reason">${appointment.reason}</div>
      </div>
      <button class="btn btn--primary btn--sm" onclick="startConsultation('${appointment.patient}')">
        Start Call
      </button>
    </div>
  `).join('');
}

function startConsultation(patientName) {
  showToast(`Starting video consultation with ${patientName}`, 'info');
  document.getElementById('video-consultation').style.display = 'block';
}

function endConsultation() {
  document.getElementById('video-consultation').style.display = 'none';
  showToast('Consultation ended', 'info');
}

// Doctor booking functions
function loadDoctors() {
  const doctorsContainer = document.getElementById('doctors-container');
  if (!doctorsContainer) return;

  doctorsContainer.innerHTML = appData.doctors.map(doctor => `
    <div class="doctor-card ${doctor.available ? '' : 'unavailable'}" onclick="selectDoctor(${doctor.id})">
      <div class="doctor-info">
        <div class="doctor-avatar">
          ${doctor.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div class="doctor-details">
          <h4>${doctor.name}</h4>
          <div class="doctor-specialty">${doctor.specialty}</div>
        </div>
      </div>
      <div class="doctor-status">
        <div class="availability-status ${doctor.available ? 'available' : 'unavailable'}">
          <span class="status-dot"></span>
          ${doctor.available ? translations[currentLanguage].available : translations[currentLanguage].unavailable}
        </div>
        <div class="doctor-languages">
          ${doctor.language.map(lang => `<span class="language-tag">${lang}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function selectDoctor(doctorId) {
  const doctor = appData.doctors.find(d => d.id === doctorId);
  if (!doctor || !doctor.available) {
    showToast('This doctor is not available right now', 'warning');
    return;
  }

  selectedDoctor = doctor;
  document.querySelectorAll('.doctor-card').forEach(card => {
    card.classList.remove('selected');
  });
  event.target.closest('.doctor-card').classList.add('selected');
  
  document.getElementById('appointment-form').style.display = 'block';
  showToast(`Selected ${doctor.name}`, 'success');
}

function handleAppointmentBooking(e) {
  e.preventDefault();
  
  if (!selectedDoctor) {
    showToast('Please select a doctor first', 'warning');
    return;
  }

  const date = document.getElementById('appointment-date').value;
  const time = document.getElementById('appointment-time').value;
  const reason = document.getElementById('consultation-reason').value;

  if (date && time) {
    showLoading(true);
    setTimeout(() => {
      showLoading(false);
      showToast(`Appointment booked with ${selectedDoctor.name} on ${date} at ${time}`, 'success');
      document.getElementById('appointment-booking-form').reset();
      document.getElementById('appointment-form').style.display = 'none';
      selectedDoctor = null;
      document.querySelectorAll('.doctor-card').forEach(card => {
        card.classList.remove('selected');
      });
    }, 2000);
  }
}

// Health records functions
function loadHealthRecords() {
  loadConsultationHistory();
  loadPrescriptionHistory();
}

function loadConsultationHistory() {
  const historyContainer = document.getElementById('consultation-history');
  if (!historyContainer) return;

  const mockHistory = [
    {
      date: '2025-09-10',
      doctor: 'Dr. Rajesh Kumar',
      diagnosis: 'Mild fever and cough',
      notes: 'Prescribed rest and medication'
    },
    {
      date: '2025-09-05',
      doctor: 'Dr. Manpreet Singh',
      diagnosis: 'Blood pressure checkup',
      notes: 'BP normal, continue medication'
    },
    {
      date: '2025-08-28',
      doctor: 'Dr. Anjali Gupta',
      diagnosis: 'Routine health checkup',
      notes: 'All vitals normal'
    }
  ];

  historyContainer.innerHTML = mockHistory.map(consultation => `
    <div class="consultation-item">
      <div class="consultation-date">${new Date(consultation.date).toLocaleDateString()}</div>
      <div class="consultation-doctor">${consultation.doctor}</div>
      <div class="consultation-diagnosis">${consultation.diagnosis}</div>
      <div class="consultation-notes">${consultation.notes}</div>
    </div>
  `).join('');
}

function loadPrescriptionHistory() {
  const historyContainer = document.getElementById('prescription-history');
  if (!historyContainer) return;

  const mockPrescriptions = [
    {
      date: '2025-09-10',
      medicine: 'Paracetamol 500mg',
      dosage: '1 tablet twice daily',
      duration: '3 days'
    },
    {
      date: '2025-09-10',
      medicine: 'Azithromycin 250mg',
      dosage: '1 tablet once daily',
      duration: '5 days'
    },
    {
      date: '2025-09-05',
      medicine: 'Amlodipine 5mg',
      dosage: '1 tablet once daily',
      duration: '30 days'
    }
  ];

  historyContainer.innerHTML = mockPrescriptions.map(prescription => `
    <div class="prescription-item">
      <div class="prescription-date">${new Date(prescription.date).toLocaleDateString()}</div>
      <div class="prescription-medicine">${prescription.medicine}</div>
      <div class="prescription-dosage">${prescription.dosage} - ${prescription.duration}</div>
    </div>
  `).join('');
}

// Medicine search functions
function displayAllMedicines() {
  const resultsContainer = document.getElementById('medicine-results');
  if (!resultsContainer) return;
  
  displayMedicineResults(appData.medicines);
}

function searchMedicine() {
  const searchTerm = document.getElementById('medicine-search').value.toLowerCase();
  const filteredMedicines = appData.medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchTerm)
  );
  
  displayMedicineResults(filteredMedicines);
  
  if (filteredMedicines.length === 0 && searchTerm) {
    showToast('No medicines found matching your search', 'info');
  }
}

function displayMedicineResults(medicines) {
  const resultsContainer = document.getElementById('medicine-results');
  if (!resultsContainer) return;

  resultsContainer.innerHTML = medicines.map(medicine => `
    <div class="medicine-card">
      <div class="medicine-header">
        <h4 class="medicine-name">${medicine.name}</h4>
        <div class="medicine-price">${medicine.price}</div>
      </div>
      <div class="medicine-details">
        <div class="pharmacy-name">${medicine.pharmacy}</div>
        <div class="availability-badge ${getAvailabilityClass(medicine.availability)}">
          ${medicine.availability}
        </div>
      </div>
    </div>
  `).join('');
}

function getAvailabilityClass(availability) {
  switch(availability) {
    case 'In Stock': return 'in-stock';
    case 'Out of Stock': return 'out-stock';
    case 'Limited Stock': return 'limited-stock';
    default: return '';
  }
}

// Symptom checker functions
function displaySymptomCategories() {
  const categoriesContainer = document.getElementById('symptom-categories');
  if (!categoriesContainer) return;

  categoriesContainer.innerHTML = appData.symptoms.map(symptom => `
    <div class="category-card" onclick="selectSymptomCategory('${symptom.category}')">
      <i class="${symptom.icon}"></i>
      <h4>${symptom.category}</h4>
    </div>
  `).join('');
}

function selectSymptomCategory(category) {
  currentCategory = category;
  currentQuestionIndex = 0;
  symptomAnswers = {};
  
  document.querySelector('.symptom-categories').style.display = 'none';
  document.getElementById('symptom-questions').style.display = 'block';
  document.getElementById('current-category').textContent = category;
  
  displayCurrentQuestion();
}

function displayCurrentQuestion() {
  const categoryData = appData.symptoms.find(s => s.category === currentCategory);
  if (!categoryData) return;

  const questionsContainer = document.getElementById('questions-container');
  const currentQuestion = categoryData.questions[currentQuestionIndex];

  questionsContainer.innerHTML = `
    <div class="question-item">
      <div class="question-text">${currentQuestion}</div>
      <div class="answer-options">
        <button class="answer-option" onclick="selectAnswer('yes')">Yes</button>
        <button class="answer-option" onclick="selectAnswer('no')">No</button>
        <button class="answer-option" onclick="selectAnswer('sometimes')">Sometimes</button>
      </div>
    </div>
  `;

  updateQuestionNavigation();
}

function selectAnswer(answer) {
  const categoryData = appData.symptoms.find(s => s.category === currentCategory);
  const currentQuestion = categoryData.questions[currentQuestionIndex];
  
  symptomAnswers[currentQuestion] = answer;
  
  document.querySelectorAll('.answer-option').forEach(option => {
    option.classList.remove('selected');
  });
  event.target.classList.add('selected');
  
  updateQuestionNavigation();
}

function updateQuestionNavigation() {
  const categoryData = appData.symptoms.find(s => s.category === currentCategory);
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const resultsBtn = document.getElementById('results-btn');
  
  prevBtn.style.display = currentQuestionIndex > 0 ? 'inline-block' : 'none';
  
  const isLastQuestion = currentQuestionIndex >= categoryData.questions.length - 1;
  const hasCurrentAnswer = symptomAnswers[categoryData.questions[currentQuestionIndex]];
  
  if (isLastQuestion && hasCurrentAnswer) {
    nextBtn.style.display = 'none';
    resultsBtn.style.display = 'inline-block';
  } else {
    nextBtn.style.display = hasCurrentAnswer ? 'inline-block' : 'none';
    resultsBtn.style.display = 'none';
  }
}

function nextQuestion() {
  const categoryData = appData.symptoms.find(s => s.category === currentCategory);
  if (currentQuestionIndex < categoryData.questions.length - 1) {
    currentQuestionIndex++;
    displayCurrentQuestion();
  }
}

function previousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    displayCurrentQuestion();
  }
}

function showResults() {
  document.getElementById('symptom-questions').style.display = 'none';
  document.getElementById('symptom-results').style.display = 'block';
  
  const resultsContainer = document.getElementById('results-content');
  const yesAnswers = Object.values(symptomAnswers).filter(answer => answer === 'yes').length;
  const totalAnswers = Object.keys(symptomAnswers).length;
  
  let recommendation = '';
  let severity = '';
  
  if (yesAnswers >= totalAnswers * 0.7) {
    severity = 'High';
    recommendation = 'We recommend booking an immediate consultation with a doctor. Your symptoms suggest you need medical attention.';
  } else if (yesAnswers >= totalAnswers * 0.4) {
    severity = 'Moderate';
    recommendation = 'Please consider booking a consultation within the next few days. Monitor your symptoms closely.';
  } else {
    severity = 'Low';
    recommendation = 'Your symptoms appear mild. Continue to monitor and book a consultation if symptoms worsen.';
  }
  
  resultsContainer.innerHTML = `
    <div class="analysis-result">
      <h4>Symptom Severity: <span style="color: ${severity === 'High' ? 'var(--color-error)' : severity === 'Moderate' ? 'var(--color-warning)' : 'var(--color-success)'}">${severity}</span></h4>
      <p>${recommendation}</p>
      <div style="margin-top: 20px;">
        <button class="btn btn--primary" onclick="showSection('book-consultation')">Book Consultation</button>
        <button class="btn btn--outline" onclick="restartSymptomChecker()" style="margin-left: 10px;">Check Another Symptom</button>
      </div>
    </div>
  `;
}

function restartSymptomChecker() {
  document.querySelector('.symptom-categories').style.display = 'block';
  document.getElementById('symptom-questions').style.display = 'none';
  document.getElementById('symptom-results').style.display = 'none';
  
  currentCategory = null;
  currentQuestionIndex = 0;
  symptomAnswers = {};
}

// Emergency functions
function initiateEmergencyCall() {
  showToast('Connecting to emergency services...', 'info');
  showLoading(true);
  
  setTimeout(() => {
    showLoading(false);
    showToast('Connected to Dr. Rajesh Kumar (On-Duty)', 'success');
    // Simulate emergency consultation interface
    alert('Emergency consultation started. In a real app, this would connect to video call interface.');
  }, 3000);
}

function callHospital() {
  showToast('Calling Nabha Civil Hospital...', 'info');
  // In a real app, this would initiate a phone call
  setTimeout(() => {
    alert('In a real app, this would dial +91-1765-222-333');
  }, 1000);
}

// Utility functions
function showLoading(show) {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.style.display = show ? 'flex' : 'none';
  }
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px;">
      <i class="fas fa-${getToastIcon(type)}"></i>
      <span>${message}</span>
    </div>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

function getToastIcon(type) {
  switch(type) {
    case 'success': return 'check-circle';
    case 'error': return 'exclamation-circle';
    case 'warning': return 'exclamation-triangle';
    default: return 'info-circle';
  }
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function simulateNetworkStatus() {
  const indicator = document.getElementById('offline-indicator');
  if (!indicator) return;

  // Simulate random offline/online status
  setInterval(() => {
    const isOffline = Math.random() < 0.1; // 10% chance of being offline
    indicator.style.display = isOffline ? 'flex' : 'none';
    
    if (isOffline) {
      showToast('Connection lost. Some features may be limited.', 'warning');
    }
  }, 30000); // Check every 30 seconds
}

// Initialize language on load
document.addEventListener('DOMContentLoaded', function() {
  updateLanguageButtons();
  translatePage();
});