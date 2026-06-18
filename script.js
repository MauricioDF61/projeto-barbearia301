document.addEventListener("DOMContentLoaded", function () {
    const mobileMenu = document.getElementById("mobile-menu");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-item a");

    // Abre e fecha o menu ao clicar no botão hambúrguer
    mobileMenu.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

    // Fecha o menu automaticamente ao clicar em qualquer link
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
        });
    });
});
