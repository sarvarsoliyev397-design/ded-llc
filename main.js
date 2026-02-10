function contactPartner(name, phone) {
    document.getElementById('contact-modal').style.display = 'flex';
    document.getElementById('contact-title').innerText = name + " bilan aloqa";
    document.getElementById('call-btn').href = "tel:" + phone;
}

function closeContact() {
    document.getElementById('contact-modal').style.display = 'none';
}

// JS 'sarlavha' degan ID orqali HTML-ni topadi
const sarlavha = document.getElementById('sarlavha');
const tugma = document.getElementById('tugma');

tugma.onclick = function() {
    sarlavha.innerText = "Matn o'zgardi!"; // Matnni o'zgartirish
    sarlavha.style.color = "red";          // Rangni o'zgartirish
};