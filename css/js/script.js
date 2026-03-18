// Alterna tema claro/escuro
function toggleTheme() {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
}

// Menu responsivo
function toggleMenu() {
    document.getElementById('menu').classList.toggle('active');
}

// Validação do formulário de contato
document.getElementById('formContato').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nome || !email || !mensagem) {
        alert('Preencha todos os campos!');
        return;
    }

    if (!emailValido.test(email)) {
        alert('E-mail inválido!');
        return;
    }

    alert('Mensagem enviada com sucesso!');
    this.reset();
});