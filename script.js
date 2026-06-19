 // Ambil elemen HTML yang dibutuhkan
const loginForm = document.getElementById('loginForm');
const loginPage = document.getElementById('loginPage');
const mainPage = document.getElementById('mainPage');
const logoutBtn = document.getElementById('logoutBtn');
const welcomeUser = document.getElementById('welcomeUser');

// Logika ketika form login di-submit
loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah reload halaman

    const email = document.getElementById('email').value;
    const namaUser = email.split('@')[0]; // Ambil nama depan email

    // PROSES PINDAH HALAMAN (Sembunyikan login, munculkan main page)
    loginPage.classList.add('hide');
    mainPage.classList.remove('hide');

    // Ubah teks sapaan sesuai nama user
    welcomeUser.innerText = `Annyeong, ${namaUser}! `;
});

// Logika ketika tombol logout di-klik
logoutBtn.addEventListener('click', function() {
    // BALIK HALAMAN (Sembunyikan main page, munculkan login)
    mainPage.classList.add('hide');
    loginPage.classList.remove('hide');
    
    loginForm.reset(); // Kosongkan isi form input lagi
});