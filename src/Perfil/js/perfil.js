document.addEventListener("DOMContentLoaded", function () {
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
  const profileContainer = document.getElementById("profile-container");

  if (usuarioLogado) {
    profileContainer.style.display = "block"; // Exibe o perfil se o usuário estiver logado
  } else {
    alert("Você precisa estar logado para acessar esta página.");
    window.location.href = "/psg-ads-2024-2-p7-proj-tidai-t1-pegue-e-leve/src/Cadastro-Usuario/cadastro.html";
  }

  // Função para carregar dados do LocalStorage e exibir no perfil
  function carregarPerfil() {
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (usuario) {
      // Atualiza as informações do perfil com os dados do LocalStorage
      document.querySelector(
        ".profile-info .field1"
      ).textContent = `Email: ${usuario.email}`;
      document.querySelector(
        ".profile-info .field2"
      ).textContent = `Data de Nascimento: ${usuario.dataNascimento}`;
      document.querySelector(
        ".profile-info .field3"
      ).textContent = `Telefone: ${usuario.telefone}`;
      document.querySelector(
        ".profile-info .field4"
      ).textContent = `Cidade: ${usuario.cidade}`;

      // Verifica se existe uma imagem de perfil salva e a exibe
      if (usuario.foto) {
        document.querySelector(".profile-picture img").src = usuario.foto;
      }
    } else {
      // Caso não exista um usuário logado, exibe uma mensagem ou redireciona
      alert("Nenhum usuário logado. Por favor, faça o login.");
      window.location.href = "/psg-ads-2024-2-p7-proj-tidai-t1-pegue-e-leve/src/Cadastro-Usuario/cadastro.html";
    }
  }

  // Carrega o perfil ao iniciar a página
  carregarPerfil();
});
