// Gerenciamento de Tema
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Verifica o tema salvo ou usa dark mode por padrão
const currentTheme = localStorage.getItem('theme') || 'dark-mode';
body.classList.add(currentTheme);
updateThemeIcon(currentTheme);

// Event listener para o botão de toggle
themeToggle.addEventListener('click', function() {
    if (body.classList.contains('light-mode')) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark-mode');
        updateThemeIcon('dark-mode');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light-mode');
        updateThemeIcon('light-mode');
    }
});

// Atualiza o ícone do botão
function updateThemeIcon(theme) {
    if (theme === 'dark-mode') {
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
}

// Animação do Neymar ao enviar formulário
document.getElementById('formulario').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Cria o Guepardo
    const neymar = document.createElement('div');
    neymar.classList.add('ghost');
    neymar.textContent = '🐆';
    
    // Posição aleatória ao enviar
    const posX = Math.random() * window.innerWidth;
    const posY = window.innerHeight - 100;
    
    neymar.style.left = posX + 'px';
    neymar.style.top = posY + 'px';
    
    // Adiciona ao documento
    document.body.appendChild(neymar);
    
    // Remove o elemento após a animação terminar
    setTimeout(() => {
        neymar.remove();
    }, 2000);
    
    // Limpa o formulário
    this.reset();
});
