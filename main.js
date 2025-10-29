// Exemplo: abrir/fechar respostas do FAQ
document.querySelectorAll('.faq-item h3').forEach(pergunta => {
    pergunta.addEventListener('click', () => {
        const resposta = pergunta.nextElementSibling;
        resposta.classList.toggle('ativo');
    });
});
