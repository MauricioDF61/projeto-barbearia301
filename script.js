
// Seleção dos elementos do menu mobile
const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-item a');

// Abre e fecha o menu mobile ao clicar no ícone de barras
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Alterna o ícone de barras para o ícone de "X"
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark'); 
});

// Fecha o menu automaticamente quando o usuário clica em um link de seção
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-xmark'); 
    });
});

