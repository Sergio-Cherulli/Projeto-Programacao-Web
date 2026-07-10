document.addEventListener("DOMContentLoaded", function() {
    
    const formulario = document.getElementById("formulario-contato");
    const campoNome = document.getElementById("campo-nome");
    const campoEmail = document.getElementById("campo-email");
    const campoMensagem = document.getElementById("campo-mensagem");
    const alertaNome = document.getElementById("alerta-nome");
    const alertaEmail = document.getElementById("alerta-email");
    const alertaTexto = document.getElementById("alerta-texto");
    const quadroAviso = document.getElementById("quadro-aviso");
    formulario.addEventListener("submit", function(evento) {
        
        evento.preventDefault();
        alertaNome.textContent = "";
        alertaEmail.textContent = "";
        alertaTexto.textContent = "";
        quadroAviso.textContent = "";
        quadroAviso.className = "escondido"; 
        
        const nomeDigitado = campoNome.value.trim();
        const emailDigitado = campoEmail.value.trim();
        const textoDigitado = campoMensagem.value.trim();
        
        let tudoValidado = true;
        
        if (nomeDigitado === "") {
            alertaNome.textContent = "Ops! Preciso saber o seu nome.";
            tudoValidado = false;
        }
        
        if (emailDigitado === "") {
            alertaEmail.textContent = "Não esqueça de colocar seu e-mail.";
            tudoValidado = false;
        } else if (!verificarFormatoEmail(emailDigitado)) {
            alertaEmail.textContent = "Este formato de e-mail parece estranho. Tente algo como: nome@dominio.com";
            tudoValidado = false;
        }
        
        if (textoDigitado === "") {
            alertaTexto.textContent = "Por favor, escreva alguma mensagem antes de enviar.";
            tudoValidado = false;
        }
        
        if (tudoValidado) {
            simularEnvio(nomeDigitado);
        }
    });

    function verificarFormatoEmail(emailTeste) {
        const regraEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regraEmail.test(emailTeste);
    }

    function simularEnvio(nomeUsuario) {

        formulario.classList.add("escondido");
        quadroAviso.textContent = `Que legal, ${nomeUsuario}! Sua mensagem foi enviada com sucesso e em breve responderei.`;
        quadroAviso.className = "tudo-certo";
        formulario.reset();
    }
});