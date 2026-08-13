// Funcionalidade de Alternância de Tema (Modo Claro/Escuro)
const themeToggleBtn = document.getElementById('themeToggle');

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggleBtn.textContent = 'Modo Escuro';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.textContent = 'Modo Claro';
    }
});

// Funcionalidade do botão de Curtir
const likeBtn = document.getElementById('likeBtn');
const likeCount = document.getElementById('likeCount');
let liked = false;

likeBtn.addEventListener('click', () => {
    let count = parseInt(likeCount.textContent);
    if (!liked) {
        likeCount.textContent = count + 1;
        likeBtn.style.backgroundColor = '#111111';
        liked = true;
    } else {
        likeCount.textContent = count - 1;
        likeBtn.style.backgroundColor = 'var(--primary-color)';
        liked = false;
    }
});