// MENU NAVIGASI MOBILE

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }

});

// MENUTUP MENU SETELAH DIKLIK

const menuItems = document.querySelectorAll(".nav-links a");

menuItems.forEach(function(item) {

    item.addEventListener("click", function() {

        navLinks.classList.remove("show");
        menuToggle.innerHTML = "☰";

    });

});

// TAHUN OTOMATIS DI FOOTER

document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("Website Portfolio Syahrillah berhasil dijalankan!");