// Tema escuro/claro
function mudarTema() {
    document.body.classList.toggle('escuro');
    
    if (document.body.classList.contains('escuro')) {
        localStorage.setItem('tema', 'escuro');
        document.getElementById('tema').textContent = '☀️';
    } else {
        localStorage.setItem('tema', 'claro');
        document.getElementById('tema').textContent = '🌙';
    }
}

// Modal
function abrirModal() {
    document.getElementById('modal').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

// Máscara telefone
function mascaraTel(input) {
    let num = input.value.replace(/\D/g, '');
    if (num.length <= 10) {
        num = num.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else {
        num = num.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    input.value = num;
}

// Validar email
function validarEmail(input) {
    if (input.value && !input.value.includes('@')) {
        input.style.borderColor = 'red';
    } else {
        input.style.borderColor = '#ccc';
    }
}

// Scroll suave
function scrollSuave(id) {
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
}

// Animar barras
function animarBarras() {
    const barras = document.querySelectorAll('.barra span');
    barras.forEach(function(barra) {
        const largura = barra.style.width;
        barra.style.width = '0%';
        setTimeout(function() {
            barra.style.width = largura;
        }, 300);
    });
}

// Enviar formulário
function enviarForm(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const tel = document.getElementById('tel').value;
    const email = document.getElementById('email').value;
    const msg = document.getElementById('msg').value;
    
    if (!nome || !tel || !email || !msg) {
        alert('Preencha todos os campos!');
        return;
    }
    
    alert('Mensagem enviada!');
    document.querySelector('form').reset();
}

// Quando carregar
window.onload = function() {
    // Carregar tema
    if (localStorage.getItem('tema') === 'escuro') {
        document.body.classList.add('escuro');
        document.getElementById('tema').textContent = '☀️';
    }
    
    // Botão tema
    document.getElementById('tema').onclick = mudarTema;
    
    // Links menu
    document.querySelectorAll('.header a').forEach(function(link) {
        link.onclick = function(e) {
            e.preventDefault();
            scrollSuave(this.getAttribute('href'));
        };
    });
    
    // Máscara telefone
    document.getElementById('tel').oninput = function() {
        mascaraTel(this);
    };
    
    // Validar email
    document.getElementById('email').onblur = function() {
        validarEmail(this);
    };
    
    // Formulário
    document.querySelector('form').onsubmit = enviarForm;
    
    // Fechar modal
    window.onclick = function(e) {
        if (e.target === document.getElementById('modal')) {
            fecharModal();
        }
    };
    
    // Animar ao rolar
    window.onscroll = function() {
        const habilidades = document.getElementById('habilidades');
        if (habilidades.getBoundingClientRect().top < window.innerHeight) {
            animarBarras();
        }
    };
};