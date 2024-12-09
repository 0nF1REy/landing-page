"use strict";

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formNewsletter');
    const mensagem = document.getElementById('mensagem');
  
    form.addEventListener('submit', event => {
      event.preventDefault(); 
  
      const nome = document.getElementById('nome').value.trim();
  
      if (nome) {
        
        mensagem.innerHTML = `<i class="fas fa-check-circle"></i> Obrigado ${nome}, por se inscrever na nossa Newsletter!`;
        mensagem.style.display = 'block';
  
        setTimeout(() => {
          mensagem.style.display = 'none';
        }, 3000);
  
        // Limpa o formulário
        form.reset();
      }
    });
  });
  