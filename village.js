// 1. Mobile Responsive Menu Toggle
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenu.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Link click karne par menu close karne ke liye
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenu.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// 2. Advanced Complaint Form Processing
document.getElementById('complaintForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Default submission block karne ke liye
    
    // Values read karna
    let name = document.getElementById('compName').value.trim();
    let phone = document.getElementById('compPhone').value.trim();
    let type = document.getElementById('compType').value;
    let message = document.getElementById('compMessage').value.trim();
    
    // Phone Number validation (India 10 Digits)
    let phoneReg = /^[6-9]\d{9}$/;
    if(!phoneReg.test(phone)) {
        alert("Kripya ek sahi 10-digit mobile number bharein.");
        return;
    }
    
    // Random Complaint Token Number Generator (Gaon walo ko thoda professional experience dene ke liye)
    let tokenNumber = "VLLG-" + Math.floor(100000 + Math.random() * 900000);
    
    // Success Notification Alert
    alert(`प्रणाम ${name} ji!\n\nAapki ${type} se judi shikayat safaltapoorvak darj kar li gayi hai.\n\nYour Complaint Token Number: ${tokenNumber}\nPanchayat Pratinidhi jald hi aapse sampark karenge.`);
    
    // Reset Form fields
    this.reset();
});
// ===================================================
// LOGIN MODAL SYSTEM LOGIC
// ===================================================
const loginModal = document.getElementById('loginModal');
const loginBtnNav = document.getElementById('loginBtnNav');
const closeModal = document.getElementById('closeModal');
const loginForm = document.getElementById('loginForm');

// 1. Login button click karne par Modal kholna
loginBtnNav.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'flex'; // Modal ko dikhayega
});

// 2. Close (X) click karne par Modal band karna
closeModal.addEventListener('click', () => {
    loginModal.style.display = 'none';
});

// 3. Modal ke bahar click karne par bhi band ho jaye
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
});

// 4. Form Submit aur Verification
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let userInput = document.getElementById('username').value.trim();
    let passInput = document.getElementById('password').value.trim();
    
    // Demo checking (Real database ke bina default password)
    if(userInput === "gaon" && passInput === "1234") {
        alert("🎉 Login Safal Hua! Welcome to Digital Panchayat Portal.");
        
        // Nav bar ke button ka text badal kar user ka naam dikhana
        loginBtnNav.innerHTML = `<i class="fas fa-user-circle"></i> Namaste, ${userInput}`;
        loginBtnNav.style.backgroundColor = "#4ade80"; // Button green ho jayega
        
        // Modal band karna
        loginModal.style.display = 'none';
    } else {
        alert("❌ Galat Username ya Password! Kripya sahi details bharein.");
    }
});