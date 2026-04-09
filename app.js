/* ============================================
   MediScan AI — Application Logic
   Simulated AI diagnostics for prototyping
   ============================================ */

// ===== GLOBALS =====
let currentStep = 1;
let selectedSeverity = null;

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (navLink) {
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                navLink.classList.add('active');
            }
        }
    });
});

// ===== ANIMATED COUNTERS =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.round(target * eased).toLocaleString('id-ID');
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

// Trigger counter animation when hero is in view
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const heroSection = document.getElementById('hero');
if (heroSection) heroObserver.observe(heroSection);

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.step-card, .result-card, .disclaimer-banner').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// ===== FORM STEP NAVIGATION =====
function updateStepIndicator() {
    const steps = document.querySelectorAll('.form-step');
    const lines = document.querySelectorAll('.step-line');

    steps.forEach((step, index) => {
        const stepNum = index + 1;
        step.classList.remove('active', 'completed');
        if (stepNum === currentStep) {
            step.classList.add('active');
        } else if (stepNum < currentStep) {
            step.classList.add('completed');
        }
    });

    lines.forEach((line, index) => {
        line.classList.toggle('active', index < currentStep - 1);
    });
}

function showPanel(step) {
    document.querySelectorAll('.form-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    const panel = document.getElementById(`panel-${step}`);
    if (panel) {
        panel.classList.add('active');
    }
}

function nextStep(from) {
    // Validate current step
    if (!validateStep(from)) return;

    currentStep = from + 1;
    showPanel(currentStep);
    updateStepIndicator();

    // Scroll to form top
    document.getElementById('assessment').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function prevStep(from) {
    currentStep = from - 1;
    showPanel(currentStep);
    updateStepIndicator();
}

function validateStep(step) {
    if (step === 1) {
        const name = document.getElementById('patient-name').value.trim();
        const age = document.getElementById('patient-age').value;
        const gender = document.getElementById('patient-gender').value;

        if (!name) {
            shakeInput('patient-name');
            return false;
        }
        if (!age || age < 1 || age > 120) {
            shakeInput('patient-age');
            return false;
        }
        if (!gender) {
            shakeInput('patient-gender');
            return false;
        }
        return true;
    }

    if (step === 2) {
        const symptoms = document.querySelectorAll('input[name="symptoms"]:checked');
        if (symptoms.length === 0) {
            // Shake the symptom container
            const container = document.querySelector('.symptom-categories');
            container.style.animation = 'shake 0.5s ease';
            setTimeout(() => container.style.animation = '', 500);
            return false;
        }
        return true;
    }

    return true;
}

function shakeInput(id) {
    const el = document.getElementById(id);
    el.style.borderColor = 'var(--red-400)';
    el.style.animation = 'shake 0.5s ease';
    el.focus();
    setTimeout(() => {
        el.style.animation = '';
        el.style.borderColor = '';
    }, 1000);
}

// Add shake keyframes dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-8px); }
        40% { transform: translateX(8px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
    }
`;
document.head.appendChild(shakeStyle);

// ===== SEVERITY SELECTOR =====
document.querySelectorAll('.severity-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.severity-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSeverity = parseInt(btn.getAttribute('data-level'));
    });
});

// ===== SUBMIT & AI SIMULATION =====
function submitAssessment() {
    // Gather data
    const formData = gatherFormData();
    if (!formData) return;

    // Show loading
    showLoading();

    // Simulate AI processing
    simulateAIAnalysis(formData);
}

function gatherFormData() {
    const name = document.getElementById('patient-name').value.trim();
    const age = document.getElementById('patient-age').value;
    const gender = document.getElementById('patient-gender').value;
    const duration = document.getElementById('symptom-duration').value;
    const notes = document.getElementById('additional-notes').value.trim();

    const historyCheckboxes = document.querySelectorAll('input[name="history"]:checked');
    const history = Array.from(historyCheckboxes).map(cb => cb.value);

    const symptomCheckboxes = document.querySelectorAll('input[name="symptoms"]:checked');
    const symptoms = Array.from(symptomCheckboxes).map(cb => cb.value);

    if (symptoms.length === 0) {
        alert('Silakan pilih minimal satu gejala.');
        return null;
    }

    return { name, age, gender, history, symptoms, duration, severity: selectedSeverity, notes };
}

function showLoading() {
    const overlay = document.getElementById('loading-overlay');
    overlay.classList.add('active');

    const loadingTexts = [
        'Memproses data dengan AI diagnostik...',
        'Mencocokkan pola gejala...',
        'Menganalisis korelasi penyakit...',
        'Menghitung probabilitas...',
        'Menyusun rekomendasi...',
        'Finalisasi hasil analisis...'
    ];

    const loadingTextEl = document.getElementById('loading-text');
    const barFill = document.getElementById('loading-bar-fill');

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 18 + 5;
        if (progress > 100) progress = 100;
        barFill.style.width = progress + '%';

        const textIndex = Math.min(Math.floor(progress / 18), loadingTexts.length - 1);
        loadingTextEl.textContent = loadingTexts[textIndex];

        if (progress >= 100) {
            clearInterval(interval);
        }
    }, 400);
}

function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    overlay.classList.remove('active');
    document.getElementById('loading-bar-fill').style.width = '0%';
}

// ===== SIMULATED AI ENGINE =====
const diseaseDatabase = {
    'influenza': {
        name: 'Influenza (Flu)',
        symptoms: ['demam', 'kelelahan', 'sakit-kepala', 'menggigil', 'batuk', 'pilek', 'nyeri-otot'],
        description: 'Infeksi virus pada saluran pernapasan yang menyebabkan demam, batuk, dan nyeri tubuh. Umumnya sembuh dalam 1–2 minggu.',
        severity: 'medium'
    },
    'common-cold': {
        name: 'Common Cold (Selesma)',
        symptoms: ['batuk', 'pilek', 'sakit-tenggorokan', 'sakit-kepala', 'kelelahan'],
        description: 'Infeksi ringan pada saluran pernapasan atas. Gejala biasanya membaik dalam 7–10 hari tanpa pengobatan khusus.',
        severity: 'low'
    },
    'gastroenteritis': {
        name: 'Gastroenteritis',
        symptoms: ['mual', 'diare', 'nyeri-perut', 'demam', 'hilang-nafsu-makan', 'kelelahan'],
        description: 'Peradangan pada lambung dan usus, biasanya disebabkan oleh infeksi virus atau bakteri. Perlu menjaga hidrasi.',
        severity: 'medium'
    },
    'migraine': {
        name: 'Migrain',
        symptoms: ['sakit-kepala', 'mual', 'pusing', 'kelelahan'],
        description: 'Sakit kepala intens yang sering disertai mual dan sensitivitas terhadap cahaya atau suara.',
        severity: 'medium'
    },
    'dengue': {
        name: 'Demam Berdarah Dengue',
        symptoms: ['demam', 'sakit-kepala', 'nyeri-otot', 'nyeri-sendi', 'kelelahan', 'mual', 'ruam-kulit'],
        description: 'Infeksi virus yang ditularkan melalui gigitan nyamuk Aedes. Memerlukan penanganan medis segera.',
        severity: 'high'
    },
    'pharyngitis': {
        name: 'Faringitis (Radang Tenggorokan)',
        symptoms: ['sakit-tenggorokan', 'demam', 'sakit-kepala', 'kelelahan'],
        description: 'Peradangan pada faring (tenggorokan) yang menyebabkan rasa sakit saat menelan.',
        severity: 'low'
    },
    'bronchitis': {
        name: 'Bronkitis',
        symptoms: ['batuk', 'sesak-napas', 'kelelahan', 'demam', 'nyeri-otot'],
        description: 'Peradangan pada saluran bronkial yang menyebabkan batuk persisten dan produksi dahak.',
        severity: 'medium'
    },
    'dermatitis': {
        name: 'Dermatitis',
        symptoms: ['ruam-kulit', 'kelelahan'],
        description: 'Kondisi peradangan kulit yang menyebabkan ruam, gatal, dan kemerahan.',
        severity: 'low'
    },
    'vertigo': {
        name: 'Vertigo',
        symptoms: ['pusing', 'mual', 'sakit-kepala', 'kelelahan'],
        description: 'Sensasi berputar atau kehilangan keseimbangan yang bisa disebabkan oleh gangguan telinga dalam.',
        severity: 'medium'
    },
    'arthritis': {
        name: 'Artritis (Radang Sendi)',
        symptoms: ['nyeri-sendi', 'kelelahan', 'nyeri-otot'],
        description: 'Peradangan pada satu atau lebih sendi yang menyebabkan nyeri dan kekakuan. Perlu evaluasi lanjutan.',
        severity: 'medium'
    }
};

function simulateAIAnalysis(formData) {
    setTimeout(() => {
        const predictions = calculatePredictions(formData);
        const recommendations = generateRecommendations(predictions, formData);

        hideLoading();
        renderResults(formData, predictions, recommendations);
        saveToHistory(formData, predictions, recommendations);
    }, 3200);
}

function calculatePredictions(formData) {
    const results = [];

    for (const [key, disease] of Object.entries(diseaseDatabase)) {
        const matchingSymptoms = formData.symptoms.filter(s => disease.symptoms.includes(s));
        if (matchingSymptoms.length === 0) continue;

        // Base probability from symptom match ratio
        let probability = (matchingSymptoms.length / disease.symptoms.length) * 70;

        // Bonus for having more matching symptoms
        probability += matchingSymptoms.length * 4;

        // Severity modifier
        if (formData.severity === 3 && disease.severity === 'high') {
            probability += 8;
        } else if (formData.severity === 1 && disease.severity === 'low') {
            probability += 5;
        }

        // Duration modifier
        if (formData.duration === '1week' || formData.duration === '2weeks' || formData.duration === '1month') {
            if (disease.severity !== 'low') probability += 5;
        }

        // Age modifier
        const age = parseInt(formData.age);
        if (age > 60 || age < 5) {
            probability += 3;
        }

        // Cap at 92 and minimum at 8
        probability = Math.min(92, Math.max(8, probability));

        // Add some randomness for realism
        probability += (Math.random() - 0.5) * 10;
        probability = Math.min(95, Math.max(5, Math.round(probability)));

        results.push({
            key,
            name: disease.name,
            probability,
            description: disease.description,
            severity: disease.severity,
            matchedSymptoms: matchingSymptoms
        });
    }

    // Sort by probability descending, take top 5
    results.sort((a, b) => b.probability - a.probability);
    return results.slice(0, 5);
}

function generateRecommendations(predictions, formData) {
    const recs = [];
    const topPrediction = predictions[0];

    if (topPrediction && topPrediction.severity === 'high') {
        recs.push({
            icon: '🚨',
            type: 'urgent',
            title: 'Segera Konsultasi Dokter',
            text: `Gejala Anda menunjukkan kemungkinan ${topPrediction.name}. Disarankan untuk segera mengunjungi fasilitas kesehatan terdekat.`
        });
    }

    if (topPrediction && topPrediction.probability > 60) {
        recs.push({
            icon: '🏥',
            type: 'caution',
            title: 'Pemeriksaan Lanjutan',
            text: 'Lakukan pemeriksaan laboratorium atau konsultasi dengan dokter spesialis untuk memastikan diagnosis.'
        });
    }

    recs.push({
        icon: '💊',
        type: 'info',
        title: 'Perhatikan Gejala',
        text: 'Catat perkembangan gejala Anda. Jika memburuk dalam 2–3 hari, segera hubungi tenaga medis.'
    });

    recs.push({
        icon: '💧',
        type: 'positive',
        title: 'Jaga Kesehatan Dasar',
        text: 'Pastikan istirahat cukup, minum air putih yang banyak, dan konsumsi makanan bergizi seimbang.'
    });

    if (formData.severity === 3) {
        recs.push({
            icon: '⚠️',
            type: 'urgent',
            title: 'Tingkat Keparahan Tinggi',
            text: 'Anda melaporkan gejala berat. Jangan tunda untuk mendapatkan penanganan medis profesional.'
        });
    }

    return recs;
}

// ===== RENDER RESULTS =====
function renderResults(formData, predictions, recommendations) {
    // Hide assessment, show results
    document.getElementById('assessment').style.display = 'none';
    document.getElementById('how-it-works').style.display = 'none';

    const dashboard = document.getElementById('results-dashboard');
    dashboard.classList.remove('hidden');
    dashboard.classList.add('visible');

    // Scroll to results
    setTimeout(() => {
        dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);

    // Render patient summary
    renderPatientSummary(formData);

    // Render predictions
    renderPredictions(predictions);

    // Render recommendations
    renderRecommendations(recommendations);

    // Generate Print Layout
    generatePrintLayout(formData, predictions, recommendations);
}

function renderPatientSummary(data) {
    const grid = document.getElementById('summary-grid');
    const genderText = data.gender === 'male' ? 'Laki-laki' : 'Perempuan';
    const durationMap = {
        'today': 'Hari ini',
        '2-3days': '2–3 hari',
        '1week': '1 minggu',
        '2weeks': '2 minggu',
        '1month': '1 bulan+'
    };
    const severityMap = { 1: 'Ringan', 2: 'Sedang', 3: 'Berat' };

    grid.innerHTML = `
        <div class="summary-item">
            <div class="label">Nama</div>
            <div class="value">${escapeHtml(data.name)}</div>
        </div>
        <div class="summary-item">
            <div class="label">Usia / Gender</div>
            <div class="value">${data.age} tahun / ${genderText}</div>
        </div>
        <div class="summary-item">
            <div class="label">Durasi Gejala</div>
            <div class="value">${durationMap[data.duration] || '-'}</div>
        </div>
        <div class="summary-item">
            <div class="label">Keparahan</div>
            <div class="value">${severityMap[data.severity] || 'Tidak dipilih'}</div>
        </div>
    `;
}

function renderPredictions(predictions) {
    const container = document.getElementById('predictions-container');
    container.innerHTML = `
        <div class="card-header" style="background:var(--bg-card);border:1px solid var(--border-light);border-radius:var(--radius-lg) var(--radius-lg) 0 0;margin-bottom:-1px;">
            <h3>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M6 22L12 16L16 20L26 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Prediksi Probabilitas Penyakit
            </h3>
        </div>
    `;

    predictions.forEach((pred, index) => {
        const levelClass = pred.probability >= 65 ? 'high' : pred.probability >= 35 ? 'medium' : 'low';
        const levelText = pred.probability >= 65 ? 'Tinggi' : pred.probability >= 35 ? 'Sedang' : 'Rendah';

        const card = document.createElement('div');
        card.className = 'prediction-card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="prediction-header">
                <div>
                    <span class="prediction-percentage ${levelClass}">${pred.probability}%</span>
                    <span class="prediction-name">${pred.name}</span>
                </div>
                <span class="prediction-badge ${levelClass}">Risiko ${levelText}</span>
            </div>
            <div class="prediction-bar-container">
                <div class="prediction-bar ${levelClass}" data-width="${pred.probability}"></div>
            </div>
            <p class="prediction-description">${pred.description}</p>
        `;

        container.appendChild(card);
    });

    // Animate bars
    setTimeout(() => {
        document.querySelectorAll('.prediction-bar').forEach(bar => {
            bar.style.width = bar.getAttribute('data-width') + '%';
        });
    }, 300);
}

function renderRecommendations(recommendations) {
    const list = document.getElementById('recommendations-list');
    list.innerHTML = recommendations.map(rec => `
        <div class="recommendation-item">
            <div class="rec-icon ${rec.type}"><span>${rec.icon}</span></div>
            <div class="rec-text">
                <h4>${rec.title}</h4>
                <p>${rec.text}</p>
            </div>
        </div>
    `).join('');
}

// ===== RESET =====
function resetAssessment() {
    // Reset form
    document.getElementById('assessment-form').reset();
    currentStep = 1;
    selectedSeverity = null;
    showPanel(1);
    updateStepIndicator();

    // Reset severity buttons
    document.querySelectorAll('.severity-btn').forEach(b => b.classList.remove('active'));

    // Show assessment sections
    document.getElementById('assessment').style.display = '';
    document.getElementById('how-it-works').style.display = '';

    // Hide results
    const dashboard = document.getElementById('results-dashboard');
    dashboard.classList.add('hidden');
    dashboard.classList.remove('visible');

    // Scroll to top
    document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
}

// ===== UTILITIES =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}

function generatePrintLayout(data, predictions, recommendations) {
    const printLayout = document.getElementById('print-layout');
    if (!printLayout) return;

    const dateStr = new Date().toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    const timeStr = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit', minute: '2-digit'
    });
    
    const genderText = data.gender === 'male' ? 'Laki-laki' : 'Perempuan';
    const severityMap = { 1: 'Ringan', 2: 'Sedang', 3: 'Berat' };

    let predsHtml = predictions.map(p => `
        <tr>
            <td><strong>${p.name}</strong></td>
            <td>${p.probability}%</td>
            <td>${p.severity === 'high' ? 'Tinggi' : p.severity === 'medium' ? 'Sedang' : 'Rendah'}</td>
            <td>${p.description}</td>
        </tr>
    `).join('');

    let recsHtml = recommendations.map(r => `<li><strong>${r.title}:</strong> ${r.text}</li>`).join('');
    
    let symptomsList = data.symptoms.map(s => s.replace(/-/g, ' ')).join(', ');
    let historyList = data.history.length > 0 && !data.history.includes('tidak-ada') 
        ? data.history.map(h => h.replace(/-/g, ' ')).join(', ') 
        : 'Tidak ada';

    printLayout.innerHTML = `
        <div class="print-header">
            <h1>Laporan Asesmen Diagnostik Awal</h1>
            <p>MediScan AI | Dicetak pada: ${dateStr} pukul ${timeStr}</p>
        </div>
        
        <div class="print-section">
            <h2>Data Pasien</h2>
            <table class="print-table">
                <tr><th>Nama Lengkap</th><td>${escapeHtml(data.name)}</td><th>Usia / Gender</th><td>${data.age} tahun / ${genderText}</td></tr>
                <tr><th>Riwayat Penyakit</th><td colspan="3" style="text-transform: capitalize;">${historyList}</td></tr>
            </table>
        </div>

        <div class="print-section">
            <h2>Detail Gejala</h2>
            <table class="print-table">
                <tr><th>Gejala Dilaporkan</th><td colspan="3" style="text-transform: capitalize;">${symptomsList}</td></tr>
                <tr><th>Tingkat Keparahan</th><td>${severityMap[data.severity] || '-'}</td><th>Durasi</th><td>${data.duration || '-'}</td></tr>
                ${data.notes ? `<tr><th>Catatan Tambahan</th><td colspan="3">${escapeHtml(data.notes)}</td></tr>` : ''}
            </table>
        </div>

        <div class="print-section">
            <h2>Hasil Prediksi AI</h2>
            <table class="print-table">
                <thead>
                    <tr>
                        <th>Kemungkinan Penyakit</th>
                        <th>Probabilitas</th>
                        <th>Tingkat Risiko</th>
                        <th>Keterangan Tambahan</th>
                    </tr>
                </thead>
                <tbody>
                    ${predsHtml}
                </tbody>
            </table>
        </div>

        <div class="print-section">
            <h2>Rekomendasi Tindakan</h2>
            <ul class="print-list">
                ${recsHtml}
            </ul>
        </div>

        <div class="print-disclaimer">
            <strong>DISCLAIMER PENTING:</strong> Laporan ini dihasilkan secara otomatis oleh sistem kecerdasan buatan (AI) hanya untuk keperluan skrining awal. Dokumen ini <strong>TIDAK BERLAKU SEBAGAI DIAGNOSIS MEDIS RESMI</strong>. Pasien sangat disarankan untuk melakukan konsultasi tatap muka dengan dokter atau fasilitas kesehatan berwenang untuk penegakan diagnosis dan pengobatan.
        </div>

        <div class="print-signature">
            <div class="print-signature-box">
                <p>Mengesahkan,</p>
                <div class="print-signature-line"></div>
                <p><strong>Sistem AI MediScan</strong></p>
                <p style="font-size:11px;color:#666;">Dokumen dihasilkan secara otomatis via sistem</p>
            </div>
        </div>
    `;
}

// ===== NEW FEATURES (NLP, Chat, History, FAQ, Top) =====

// Back to Top functionality
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// FAQ Toggle
window.toggleFaq = function(button) {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');
    
    document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
    });
    
    if (!isActive) {
        item.classList.add('active');
    }
};

// Chat Widget Logic
const chatBtn = document.getElementById('chat-btn');
const chatPanel = document.getElementById('chat-panel');
const chatIconOpen = document.getElementById('chat-icon-open');
const chatIconClose = document.getElementById('chat-icon-close');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatBody = document.getElementById('chat-body');

if (chatBtn) {
    chatBtn.addEventListener('click', () => {
        const isActive = chatPanel.classList.toggle('active');
        if (isActive) {
            chatIconOpen.style.display = 'none';
            chatIconClose.style.display = 'block';
            chatInput.focus();
        } else {
            chatIconOpen.style.display = 'block';
            chatIconClose.style.display = 'none';
        }
    });

    const sendChatMessage = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        
        // Add User message
        const userMsg = document.createElement('div');
        userMsg.className = 'chat-message user';
        userMsg.innerHTML = `<p>${escapeHtml(text)}</p>`;
        chatBody.appendChild(userMsg);
        
        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;
        
        // Simulate AI feeling
        setTimeout(() => {
            const aiMsg = document.createElement('div');
            aiMsg.className = 'chat-message ai';
            
            let response = "Maaf, saya hanya purwarupa asisten. Silakan isi form asesmen untuk hasil asesmen klinis yang akurat.";
            if (text.toLowerCase().includes('demam') || text.toLowerCase().includes('pusing')) {
                response = "Gejala tersebut bisa mengindikasikan infeksi virus seperti influenza atau dengue. Pastikan centang opsi tersebut di formulir asesmen ya!";
            } else if (text.toLowerCase().includes('sakit perut') || text.toLowerCase().includes('mual')) {
                response = "Apakah Anda juga mengalami diare? Jika ya, perbanyak asupan cairan dan lanjutkan mengisi form asesmen.";
            } else if (text.toLowerCase().includes('halo') || text.toLowerCase().includes('hai')) {
                response = "Halo! Silakan mulai asesmen dengan mengisi Nama dan Usia, lalu lanjut memilih gejala yang Anda rasakan.";
            }

            aiMsg.innerHTML = `<p>${response}</p>`;
            chatBody.appendChild(aiMsg);
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 800);
    };

    chatSend.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });
}

// Simulated NLP on Additional Notes
const notesArea = document.getElementById('additional-notes');
if (notesArea) {
    notesArea.addEventListener('input', (e) => {
        const text = e.target.value.toLowerCase();
        
        // Dictionary mapping keywords to checkbox values
        const keywordMap = {
            'demam': 'demam', 'panas': 'demam',
            'lelah': 'kelelahan', 'capek': 'kelelahan', 'lemas': 'kelelahan',
            'pusing': 'pusing', 'sakit kepala': 'sakit-kepala', 'pening': 'pusing',
            'gigil': 'menggigil', 'dingin': 'menggigil',
            'batuk': 'batuk',
            'sesak': 'sesak-napas', 'napas berat': 'sesak-napas',
            'tenggorokan': 'sakit-tenggorokan', 'nelan sakit': 'sakit-tenggorokan',
            'pilek': 'pilek', 'hidung mampet': 'pilek', 'bersin': 'pilek',
            'mual': 'mual', 'enek': 'mual', 'pengen muntah': 'mual',
            'diare': 'diare', 'mencret': 'diare',
            'sakit perut': 'nyeri-perut', 'nyeri perut': 'nyeri-perut', 'melilit': 'nyeri-perut',
            'nafsu makan': 'hilang-nafsu-makan',
            'nyeri otot': 'nyeri-otot', 'pegal': 'nyeri-otot',
            'ruam': 'ruam-kulit', 'gatal': 'ruam-kulit', 'merah': 'ruam-kulit',
            'nyeri sendi': 'nyeri-sendi', 'ngilu': 'nyeri-sendi'
        };

        for (const [keyword, value] of Object.entries(keywordMap)) {
            if (text.includes(keyword)) {
                const cb = document.querySelector(`input[name="symptoms"][value="${value}"]`);
                if (cb && !cb.checked) {
                    cb.checked = true;
                    // Highlight the card to show interaction
                    const card = cb.closest('.checkbox-card');
                    if (card) {
                        card.style.animation = 'highlight 1s ease';
                        setTimeout(() => card.style.animation = '', 1000);
                    }
                }
            }
        }
    });
}

// Local History Support
function checkLocalHistory() {
    try {
        const history = localStorage.getItem('mediscan_history');
        if (history) {
            const data = JSON.parse(history);
            const rdate = new Date(data.date).toLocaleDateString('id-ID');
            showToast(`Asesmen terakhir pada ${rdate} ditemukan.`, 'Lihat Hasil', () => {
                renderResults(data.formData, data.predictions, data.recommendations);
            });
        }
    } catch(e) {}
}

function saveToHistory(formData, predictions, recommendations) {
    const data = {
        date: new Date().toISOString(),
        formData, predictions, recommendations
    };
    localStorage.setItem('mediscan_history', JSON.stringify(data));
}

function showToast(message, btnText, callback) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    
    toast.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10" stroke="var(--blue-500)" stroke-width="2" stroke-linecap="round"/><path d="M6 10L9 13L18 4" stroke="var(--blue-500)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>${escapeHtml(message)}</span>
        <button class="toast-btn" id="toast-action-btn">${escapeHtml(btnText)}</button>
    `;
    toast.classList.add('show');
    
    document.getElementById('toast-action-btn').addEventListener('click', () => {
        toast.classList.remove('show');
        if (callback) callback();
    });

    setTimeout(() => {
        toast.classList.remove('show');
    }, 15000);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    updateStepIndicator();
    showPanel(1);
    checkLocalHistory();
});
