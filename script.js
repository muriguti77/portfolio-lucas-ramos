/* ========================================================
   Meu Portfólio - Lucas da Paz Ramos
   Aqui eu coloquei todo o JavaScript do meu site:
   toggle de tema, menu responsivo, validação do formulário
   e modal de confirmação
   ======================================================== */

// === MENU RESPONSIVO (HAMBÚRGUER) ===

// Essa função abre e fecha o menu no celular
function alternarMenu() {
  var botaoMenu = document.getElementById('menu-hamburguer');
  var listaLinks = document.getElementById('nav-links');
  
  // Alterno as classes que controlam a aparência do menu
  botaoMenu.classList.toggle('aberto');
  listaLinks.classList.toggle('aberto');
}

// Essa função fecha o menu do celular quando clico em um link
function fecharMenuMobile() {
  var botaoMenu = document.getElementById('menu-hamburguer');
  var listaLinks = document.getElementById('nav-links');
  
  // Só fecho se estiver aberto
  if (listaLinks.classList.contains('aberto')) {
    botaoMenu.classList.remove('aberto');
    listaLinks.classList.remove('aberto');
  }
}

// === VALIDAÇÃO DO FORMULÁRIO DE CONTATO ===

// Essa é a função principal que valida os campos antes de "enviar"
function validarFormulario(evento) {
  // Impedo o envio real do formulário porque é só uma simulação
  evento.preventDefault();
  
  // Pego os campos do formulário pelo id
  var campoNome = document.getElementById('campo-nome');
  var campoEmail = document.getElementById('campo-email');
  var campoMensagem = document.getElementById('campo-mensagem');
  
  // Pego os elementos onde vou mostrar as mensagens de erro
  var erroNome = document.getElementById('erro-nome');
  var erroEmail = document.getElementById('erro-email');
  var erroMensagem = document.getElementById('erro-mensagem');
  
  // Uso essa variável pra controlar se está tudo certo
  var formularioValido = true;
  
  // --- Aqui eu valido o campo Nome ---
  if (campoNome.value.trim() === '') {
    mostrarErro(campoNome, erroNome, 'Por favor, informe seu nome.');
    formularioValido = false;
  } else if (campoNome.value.trim().length < 3) {
    mostrarErro(campoNome, erroNome, 'O nome deve ter pelo menos 3 caracteres.');
    formularioValido = false;
  } else {
    limparErro(campoNome, erroNome);
  }
  
  // --- Aqui eu valido o campo E-mail ---
  // Uso essa expressão regular pra verificar se o formato do e-mail é válido
  var regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  
  if (campoEmail.value.trim() === '') {
    mostrarErro(campoEmail, erroEmail, 'Por favor, informe seu e-mail.');
    formularioValido = false;
  } else if (!regexEmail.test(campoEmail.value.trim())) {
    mostrarErro(campoEmail, erroEmail, 'Informe um e-mail válido (ex: usuario@dominio.com).');
    formularioValido = false;
  } else {
    limparErro(campoEmail, erroEmail);
  }
  
  // --- Aqui eu valido o campo Mensagem ---
  if (campoMensagem.value.trim() === '') {
    mostrarErro(campoMensagem, erroMensagem, 'Por favor, escreva sua mensagem.');
    formularioValido = false;
  } else if (campoMensagem.value.trim().length < 10) {
    mostrarErro(campoMensagem, erroMensagem, 'A mensagem deve ter pelo menos 10 caracteres.');
    formularioValido = false;
  } else {
    limparErro(campoMensagem, erroMensagem);
  }
  
  // Se todos os campos estão válidos, eu simulo o envio
  if (formularioValido) {
    // Limpo os campos depois do envio
    campoNome.value = '';
    campoEmail.value = '';
    campoMensagem.value = '';
    
    // Mostro o modal de confirmação pro usuário
    mostrarModal();
  }
}

// Essa função auxiliar mostra a mensagem de erro num campo específico
function mostrarErro(campo, elementoErro, mensagem) {
  campo.classList.add('invalido');
  elementoErro.textContent = mensagem;
  elementoErro.classList.add('visivel');
}

// Essa função auxiliar limpa o erro quando o campo é corrigido
function limparErro(campo, elementoErro) {
  campo.classList.remove('invalido');
  elementoErro.classList.remove('visivel');
  elementoErro.textContent = '';
}

// === MODAL DE CONFIRMAÇÃO ===

// Essa função mostra o modal de sucesso depois que o formulário é validado
function mostrarModal() {
  var modal = document.getElementById('modal-sucesso');
  modal.classList.add('visivel');
}

// Essa função fecha o modal quando clico no botão "Fechar"
function fecharModal() {
  var modal = document.getElementById('modal-sucesso');
  modal.classList.remove('visivel');
}

// Essa função fecha o modal se eu clicar fora da caixa de conteúdo
function fecharModalFora(evento) {
  if (evento.target.classList.contains('modal-overlay')) {
    fecharModal();
  }
}

// === INICIALIZAÇÃO ===
// Aqui eu configuro todos os eventos quando a página termina de carregar
document.addEventListener('DOMContentLoaded', function() {
  // Configuro o botão hambúrguer do menu mobile
  var menuHamburguer = document.getElementById('menu-hamburguer');
  if (menuHamburguer) {
    menuHamburguer.addEventListener('click', alternarMenu);
  }
  
  // Faço o menu mobile fechar quando clico em qualquer link
  var linksNav = document.querySelectorAll('.nav-links a');
  for (var i = 0; i < linksNav.length; i++) {
    linksNav[i].addEventListener('click', fecharMenuMobile);
  }
  
  // Configuro a validação do formulário (só na página de contato)
  var formulario = document.getElementById('form-contato');
  if (formulario) {
    formulario.addEventListener('submit', validarFormulario);
  }
  
  // Configuro o clique fora do modal pra fechar ele
  var modalOverlay = document.getElementById('modal-sucesso');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', fecharModalFora);
  }
  
  // Configuro o botão de fechar do modal
  var btnFecharModal = document.getElementById('btn-fechar-modal');
  if (btnFecharModal) {
    btnFecharModal.addEventListener('click', fecharModal);
  }
  
  // Aqui eu removo o erro do campo quando o usuário começa a digitar
  var camposFormulario = document.querySelectorAll('.form-grupo input, .form-grupo textarea');
  for (var j = 0; j < camposFormulario.length; j++) {
    camposFormulario[j].addEventListener('input', function() {
      this.classList.remove('invalido');
      var erroElemento = this.parentElement.querySelector('.form-erro');
      if (erroElemento) {
        erroElemento.classList.remove('visivel');
      }
    });
  }
});
