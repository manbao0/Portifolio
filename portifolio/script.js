// Inicializar EmailJS com a chave pública
emailjs.init('0TbM1o5yDxzUv168V');

// Selecionar o formulário e o elemento de resposta
const contactForm = document.getElementById('contactForm');
const responseMessage = document.getElementById('contactStatus');

// Adicionar listener para o submit do formulário
contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevenir o comportamento padrão do formulário

    // Enviar o formulário usando EmailJS
    emailjs.sendForm('service_wfjkw4f', 'template_f4lp0qo', this)
        .then(function(response) {
            console.log('Sucesso!', response.status, response.text);
            responseMessage.textContent = 'Mensagem enviada com sucesso!';
            responseMessage.style.color = 'green';
            contactForm.reset(); // Limpar o formulário após o envio
        }, function(error) {
            console.log('Erro...', error);
            responseMessage.textContent = 'Erro ao enviar mensagem. Tente novamente.';
            responseMessage.style.color = 'red';
        });
});