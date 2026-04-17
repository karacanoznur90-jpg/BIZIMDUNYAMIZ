// --- 1. ŞİFRE KONTROLÜ ---
function checkPassword() {
    const inputField = document.getElementById("passwordInput");
    const userInput = inputField.value.trim().toLowerCase();
    const dogruCevap = "190623"; 

    if (userInput === dogruCevap) {
        const loginScreen = document.getElementById("login-screen");
        loginScreen.style.transition = "transform 0.8s ease-in-out";
        loginScreen.style.transform = "translateY(-100%)";
        
        setTimeout(() => {
            loginScreen.style.display = "none";
        }, 800);
    } else {
        document.getElementById("error-msg").style.display = "block";
        inputField.style.border = "2px solid #ef4444";
        inputField.value = ""; 
    }
}

// --- 2. GERİ SAYIM ARACI (Hedef: 3 Mayıs 2026) ---
function startCountdown() {
    const targetDate = new Date("May 03, 2026 00:00:00").getTime();
    
    setInterval(function() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const timerElement = document.getElementById("timer");
        if (timerElement) {
            timerElement.innerHTML = days + "g " + hours + "s " + minutes + "dk " + seconds + "sn ";
        }
    }, 1000);
}

// --- 3. BERABER GEÇEN GÜN SAYACI ---
function calculateDays() {
    const tanismaTarihi = new Date("May 03, 2021").getTime();
    const bugun = new Date().getTime();
    const fark = bugun - tanismaTarihi;
    const gecenGun = Math.floor(fark / (1000 * 60 * 60 * 24));
    
    const daysElement = document.getElementById("daysCount");
    if (daysElement) daysElement.innerText = gecenGun;
}

// --- 4. NOT SİSTEMİ ---
function saveNote() {
    const noteInput = document.getElementById("noteInput");
    const notesList = document.getElementById("notesList");

    if (noteInput.value.trim() === "") return;

    const newNote = document.createElement("div");
    newNote.className = "note-item";
    const tarih = new Date().toLocaleDateString();
    newNote.innerHTML = `<strong>${tarih}:</strong> ${noteInput.value}`;
    
    notesList.appendChild(newNote);
    
    // Hafızaya kaydet
    localStorage.setItem("bizimNotlar", notesList.innerHTML);
    noteInput.value = ""; 
}

// --- 5. YILDIZ SİSTEMİ ---
function createStars() {
    const container = document.getElementById('stars-container');
    if(!container) return;
    container.innerHTML = ''; 
    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 4 + 4 + 'px';
        star.style.width = size;
        star.style.height = size;
        star.style.left = Math.random() * 100 + 'vw';
        const duration = Math.random() * 8 + 4 + 's';
        star.style.animationDuration = duration;
        star.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(star);
    }
}

// --- 6. TEMA VE MODAL AYARLARI ---
function toggleTheme() {
    const body = document.body;
    body.classList.toggle("light-mode");
    localStorage.setItem("tema", body.classList.contains("light-mode") ? "aydinlik" : "karanlik");
}

function closeModal() {
    document.getElementById("photoModal").style.display = "none";
}

// --- 7. SAYFA YÜKLENDİĞİNDE HER ŞEYİ BAŞLAT ---
window.onload = function() {
    createStars();
    calculateDays();
    startCountdown();

    // Notları hafızadan geri getir
    const savedNotes = localStorage.getItem("bizimNotlar");
    if (savedNotes && document.getElementById("notesList")) {
        document.getElementById("notesList").innerHTML = savedNotes;
    }

    // Tema hafızasını kontrol et
    const kaydedilenTema = localStorage.getItem("tema");
    if (kaydedilenTema === "aydinlik") {
        document.body.classList.add("light-mode");
    }

    // Fotoğraf büyütme tıklarını ayarla
    const modal = document.getElementById("photoModal");
    const modalImg = document.getElementById("imgFull");
    const images = document.querySelectorAll('.photos img');

    images.forEach(img => {
        img.onclick = function() {
            modal.style.display = "block";
            modalImg.src = this.src;
        }
    });

    // Enter tuşu ile şifre onayı
    const passInput = document.getElementById("passwordInput");
    if (passInput) {
        passInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                event.preventDefault();
                checkPassword();
            }
        });
    }
};