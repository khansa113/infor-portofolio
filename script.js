// Fungsi untuk menangani efek Scroll & Navbar
window.onscroll = function() {
    const nav = document.getElementById("navbar");
    
    // Navbar effect
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }

    // Progress Bar
    const progressBar = document.getElementById("progress-bar");
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
        const progress = (window.pageYOffset / totalHeight) * 100;
        progressBar.style.width = progress + "%";
    }
};

// Fungsi Reveal yang lebih cerdas (Tanpa Delay Mengganggu)
const reveal = () => {
    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 50; // Jarak piksel agar elemen dianggap terlihat

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
};

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal); 