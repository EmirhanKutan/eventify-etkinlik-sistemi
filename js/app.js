// --- 1. TEMA DEĞİŞTİRME (DARK MODE) VE LOCALSTORAGE ---
const temaButonu = document.getElementById('tema-degistir');
const body = document.body;

// Sayfa yüklendiğinde kullanıcının eski tema seçimini LocalStorage dan alıyoruz
if (localStorage.getItem('tema') === 'karanlik') {
    body.classList.add('dark-mode');
    temaButonu.textContent = 'Aydınlık Mod';
}

// Butona tıklandığında temayı değiştir ve LocalStorage a kaydet
temaButonu.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('tema', 'karanlik');
        temaButonu.textContent = 'Aydınlık Mod';
    } else {
        localStorage.setItem('tema', 'aydinlik');
        temaButonu.textContent = 'Karanlık Mod';
    }
});

// --- 2. FORM DOĞRULAMA ---
const form = document.getElementById('kayit-formu');
const isimInput = document.getElementById('kullanici-adi');
const epostaInput = document.getElementById('kullanici-eposta');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Formun sayfayı yenilemesini engeller

    // İsim boş bırakılmışsa uyar
    if (isimInput.value.trim() === '') {
        alert('Hata: Lütfen adınızı ve soyadınızı giriniz!');
        return;
    }

    // E-posta boşsa veya içinde '@' işareti yoksa uyar
    if (epostaInput.value.trim() === '' || !epostaInput.value.includes('@')) {
        alert('Hata: Lütfen geçerli bir e-posta adresi giriniz!');
        return;
    }

    // Her şey doğruysa başarılı mesajı verir
    alert('Kayıt başarılı! Bilet detayları ' + epostaInput.value + ' adresine gönderilecek.');
    form.reset(); // Formu temizle
});

// --- 3. ETKİNLİK FİLTRELEME SİSTEMİ ---
function etkinlikFiltrele(kategori) {
    const kartlar = document.querySelectorAll('.etkinlik-kart');
    
    kartlar.forEach(kart => {
        // Eğer seçilen kategori "hepsi" ise veya kartın datası seçilen kategoriyle eşleşiyorsa göster
        if (kategori === 'hepsi' || kart.getAttribute('data-kategori') === kategori) {
            kart.style.display = 'block';
        } else {
            // Eşleşmiyorsa gizle
            kart.style.display = 'none';
        }
    });
}