document.addEventListener("DOMContentLoaded", function () {
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
  const entrarButton = document.querySelector(".navbar a:nth-child(2)");
  const doarButton = document.querySelector(".navbar a:nth-child(3)");

  if (usuarioLogado) {
    // Usuário está logado
    entrarButton.textContent = "Perfil";
    entrarButton.href = "/psg-ads-2024-2-p7-proj-tidai-t1-pegue-e-leve/src/Perfil/perfil.html";
    doarButton.style.display = "inline-block"; // Exibe o botão "Doar"
  } else {
    // Usuário não está logado
    entrarButton.textContent = "Entrar";
    entrarButton.href = "/psg-ads-2024-2-p7-proj-tidai-t1-pegue-e-leve/src/Cadastro-Usuario/cadastro.html";
    doarButton.style.display = "none"; // Oculta o botão "Doar" para usuários não logados
  }

  // Campos do formulário
  const form = document.getElementById("cadastro-form");
  const telefoneInput = document.getElementById("telefone");
  const preview = document.getElementById("preview");
  const fileLabel = document.getElementById("file-label");
  const toggleLoginButton = document.getElementById("login-button");
  const toggleCadastroButton = document.getElementById("cadastro-form-button");
  const cadastroContainer = document.querySelector(".form-container");
  const loginContainer = document.querySelector(".form-container-2");
  const hamburgerMenu = document.querySelector(".hamburger-menu");
  const navbar = document.querySelector(".navbar");
  const senhaInput = document.getElementById("senha");
  const confirmaSenhaInput = document.getElementById("confirmaSenha");
  const toggleEye = document.getElementById("toggle-eye");
  const toggleEyeConfirm = document.getElementById("toggle-eye-confirm");

  // Adiciona os elementos específicos do formulário de login
  const loginSenhaInput = document.getElementById("login-senha");
  const toggleEyeLogin = document.getElementById("toggle-eye-login");

  // Funções de Exibição de Erro e Sucesso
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

  // Funções de Validação em Tempo Real
  function validateField(input) {
    if (input.id === "nome") {
      if (input.value.trim().length < 3) {
        showError(input, "O nome deve ter pelo menos 3 caracteres.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        showError(input, "Insira um email válido.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "senha") {
      if (input.value.length < 8) {
        showError(input, "A senha deve ter pelo menos 8 caracteres.");
      } else {
        showSuccess(input);
        validateField(confirmaSenhaInput); // Revalida a confirmação ao alterar a senha
      }
    } else if (input.id === "confirmaSenha") {
      if (input.value !== senhaInput.value || input.value.length < 8) {
        showError(
          input,
          "As senhas não coincidem ou têm menos de 8 caracteres."
        );
      } else {
        showSuccess(input);
      }
    } else if (input.id === "dataNascimento") {
      const today = new Date().toISOString().split("T")[0];
      if (input.value >= today) {
        showError(input, "Por favor, insira uma data válida.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "telefone") {
      const phoneRegex = /^\(\d{2}\) \d{4,5}-\d{4}$/;
      if (!phoneRegex.test(input.value)) {
        showError(input, "Insira um telefone válido.");
      } else {
        showSuccess(input);
      }
    } else if (input.id === "cidade") {
      if (input.value.trim().length < 3) {
        showError(input, "A cidade deve ter pelo menos 3 caracteres.");
      } else {
        showSuccess(input);
      }
    }
  }

  // Máscara de Telefone
  telefoneInput.addEventListener("input", function (e) {
    let telefone = e.target.value.replace(/\D/g, "");

    if (telefone.length > 11) {
      telefone = telefone.slice(0, 11);
    }

    if (telefone.length > 10) {
      telefone = telefone.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
    } else if (telefone.length > 6) {
      telefone = telefone.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
    } else if (telefone.length > 2) {
      telefone = telefone.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
    } else if (telefone.length > 0) {
      telefone = telefone.replace(/^(\d*)$/, "($1");
    } else {
      telefone = "";
    }

    e.target.value = telefone;
    validateField(e.target);
  });

  // Previsualizar a imagem carregada
  document.getElementById("foto").addEventListener("change", function (event) {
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
  });

  // Validação em Tempo Real
  form.addEventListener("input", function (event) {
    validateField(event.target);
  });

  // Toggle Visibilidade da Senha
  function togglePasswordVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);

    if (input.type === "password") {
      input.type = "text";
      icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
      input.type = "password";
      icon.classList.replace("fa-eye-slash", "fa-eye");
    }
  }

  // Event listeners para os ícones de visualização de senha nos formulários de cadastro e login
  toggleEye.addEventListener("click", () =>
    togglePasswordVisibility("senha", "toggle-eye")
  );
  toggleEyeConfirm.addEventListener("click", () =>
    togglePasswordVisibility("confirmaSenha", "toggle-eye-confirm")
  );
  if (toggleEyeLogin) {
    toggleEyeLogin.addEventListener("click", () =>
      togglePasswordVisibility("login-senha", "toggle-eye-login")
    );
  }

  // Função para salvar dados no LocalStorage
  function saveToLocalStorage() {
    const user = {
      nome: document.getElementById("nome").value,
      email: document.getElementById("email").value,
      senha: document.getElementById("senha").value,
      dataNascimento: document.getElementById("dataNascimento").value,
      telefone: document.getElementById("telefone").value,
      cidade: document.getElementById("cidade").value,
    };

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios.push(user);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("Cadastro realizado com sucesso e salvo no LocalStorage!");
  }

  // Envio do formulário de cadastro
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isFormValid = true;

    [
      "nome",
      "email",
      "senha",
      "confirmaSenha",
      "dataNascimento",
      "telefone",
      "cidade",
    ].forEach((id) => {
      const input = document.getElementById(id);
      validateField(input);
      if (input.classList.contains("is-invalid")) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      saveToLocalStorage();
      form.reset();
      [
        "nome",
        "email",
        "senha",
        "confirmaSenha",
        "dataNascimento",
        "telefone",
        "cidade",
      ].forEach((id) => {
        const input = document.getElementById(id);
        input.classList.remove("is-valid");
      });

      preview.style.display = "none";
      fileLabel.textContent = "Carregar imagem";
    }
  });

  // Alternância entre formulários de Login e Cadastro
  function toggleForm(showContainer, hideContainer) {
    hideContainer.classList.add("hidden");
    showContainer.classList.remove("hidden");
  }

  toggleLoginButton.addEventListener("click", () => {
    toggleForm(loginContainer, cadastroContainer);
  });

  toggleCadastroButton.addEventListener("click", () => {
    toggleForm(cadastroContainer, loginContainer);
  });

  // Lógica de Login
  const loginForm = document.getElementById("login-form");

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const senha = document.getElementById("login-senha").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuarioEncontrado = usuarios.find(
      (usuario) => usuario.email === email && usuario.senha === senha
    );

    if (usuarioEncontrado) {
      alert("Login realizado com sucesso!");
      window.location.href = "/psg-ads-2024-2-p7-proj-tidai-t1-pegue-e-leve/src/Home/home.html";
    } else {
      alert("Email ou senha inválidos. Tente novamente.");
    }
  });

  // Menu Hambúrguer
  hamburgerMenu.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });
});
