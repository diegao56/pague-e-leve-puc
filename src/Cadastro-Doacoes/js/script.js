document.addEventListener("DOMContentLoaded", function () {
  // Ajuste da navbar com base no estado de login
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
  const doarButton = document.querySelector(".navbar a:nth-child(3)");
  const entrarButton = document.querySelector(".navbar a:nth-child(2)");

  if (usuarioLogado) {
    // Usuário está logado
    entrarButton.textContent = "Perfil";
    entrarButton.href = "/src/Perfil/perfil.html";
    doarButton.style.display = "inline-block"; // Exibe o botão "Doar"
  } else {
    // Usuário não está logado
    entrarButton.textContent = "Entrar";
    entrarButton.href = "/src/Cadastro-Usuario/cadastro.html";
    doarButton.style.display = "none"; // Oculta o botão "Doar" para usuários não logados

    // Redireciona para a página de login/cadastro caso tente acessar sem estar logado
    alert("Você precisa estar logado para acessar a página de doações!");
    window.location.href = "/src/Cadastro-Usuario/cadastro.html";
  }

  // Validações dos campos do formulário e reset após salvar
  const form = document.getElementById("doacao-form");
  const fileInput = document.getElementById("foto");
  const fileLabel = document.getElementById("file-label");
  const preview = document.getElementById("preview");

  function showError(input, message) {
    const errorMessage = document.getElementById(`${input.id}-error`);
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
  }

  function showSuccess(input) {
    const errorMessage = document.getElementById(`${input.id}-error`);
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    errorMessage.style.display = "none";
  }

  // Função para resetar o formulário ao estado padrão
  function resetForm() {
    // Remove as classes de validação
    [
      "titulo",
      "descricao",
      "categoria",
      "quantidade",
      "dataDisponibilidade",
      "localizacao",
    ].forEach((id) => {
      const input = document.getElementById(id);
      input.classList.remove("is-invalid", "is-valid");
    });

    // Redefine o texto do campo de imagem
    fileLabel.textContent = "Carregar imagem";
    preview.style.display = "none"; // Remove o preview da imagem
  }

  // Validações para o evento de digitação
  function validateField(input) {
    if (input.id === "titulo") {
      if (input.value.trim() === "" || input.value.length < 3) {
        showError(input, "O título deve ter pelo menos 3 caracteres.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "descricao") {
      if (input.value.trim() === "" || input.value.length < 10) {
        showError(input, "A descrição deve ter pelo menos 10 caracteres.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "categoria") {
      if (input.value === "") {
        showError(input, "Por favor, selecione uma categoria.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "quantidade") {
      if (input.value <= 0 || isNaN(input.value)) {
        showError(input, "Insira uma quantidade válida maior que zero.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "dataDisponibilidade") {
      const today = new Date().toISOString().split("T")[0];
      if (input.value < today) {
        showError(input, "Por favor, insira uma data válida a partir de hoje.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "localizacao") {
      if (input.value.trim().length < 3) {
        showError(
          input,
          "Por favor, insira a localização com cidade e bairro."
        );
      } else {
        showSuccess(input);
      }
    }
  }

  // Adicionando o evento de input para validar enquanto o usuário digita
  form.addEventListener("input", function (event) {
    validateField(event.target);
  });

  // Valida o formulário completo ao enviar
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isFormValid = true;

    // Valida todos os campos individualmente
    [
      "titulo",
      "descricao",
      "categoria",
      "quantidade",
      "dataDisponibilidade",
      "localizacao",
    ].forEach((id) => {
      const input = document.getElementById(id);
      validateField(input);
      if (input.classList.contains("is-invalid")) {
        isFormValid = false;
      }
    });

    // Se o formulário estiver válido
    if (isFormValid) {
      // Salvar no localStorage
      const doacao = {
        titulo: document.getElementById("titulo").value,
        descricao: document.getElementById("descricao").value,
        categoria: document.getElementById("categoria").value,
        quantidade: document.getElementById("quantidade").value,
        dataDisponibilidade: document.getElementById("dataDisponibilidade")
          .value,
        localizacao: document.getElementById("localizacao").value,
      };

      localStorage.setItem("doacao", JSON.stringify(doacao));
      alert("Cadastro realizado com sucesso!");

      // Reseta o formulário e o preview da imagem
      form.reset();
      resetForm();
    }
  });

  // Event listener para o botão de cancelar
  document
    .getElementById("cancelar-button")
    .addEventListener("click", function () {
      form.reset();
      resetForm();
    });
});

// Ajustes do preview da foto

document.addEventListener("DOMContentLoaded", function () {
  const fileInput = document.getElementById("foto");
  const preview = document.getElementById("preview");
  const fileLabel = document.getElementById("file-label");

  // Função para pré-visualizar a imagem
  function previewImage(event) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function () {
      preview.src = reader.result;
      preview.style.display = "block";
      fileLabel.textContent = "Imagem selecionada";
    };

    if (file) {
      reader.readAsDataURL(file);
    } else {
      preview.style.display = "none";
      fileLabel.textContent = "Carregar imagem";
    }
  }

  // Event listener para mostrar a imagem
  fileInput.addEventListener("change", previewImage);

  // Event listener para o botão de cancelar
  document
    .getElementById("cancelar-button")
    .addEventListener("click", function () {
      document.getElementById("doacao-form").reset();
      preview.style.display = "none";
      fileLabel.textContent = "Carregar imagem";
      // Remover validações visuais ao resetar
      document.querySelectorAll(".is-valid, .is-invalid").forEach((element) => {
        element.classList.remove("is-valid", "is-invalid");
      });
      document.querySelectorAll(".error-message").forEach((message) => {
        message.style.display = "none";
      });
    });
});
