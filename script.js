document.addEventListener('DOMContentLoaded', () => {
    const botoes = document.querySelectorAll('.btn');

    botoes.forEach(botao => {
        botao.addEventListener('click', () => {
            alert("Em breve: Uma análise completa sobre a fortuna deste bilionário!");
        });
    });
    
    console.log("Projeto Bilionários iniciado com sucesso.");


    // Seleciona os elementos
const botao = document.getElementById('btn-curiosidade');
const texto = document.getElementById('texto-curiosidade');

// Adiciona o evento de clique
botao.addEventListener('click', function() {
    if (texto.style.display === 'none') {
        texto.style.display = 'block';
        botao.textContent = 'Fechar Curiosidade';
    } else {
        texto.style.display = 'none';
        botao.textContent = 'Ler Curiosidade';
    }
});



});