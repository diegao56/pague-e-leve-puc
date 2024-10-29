document.addEventListener("DOMContentLoaded", function () {
  const telefoneInput = document.getElementById("telefone");

  telefoneInput.addEventListener("input", function (e) {
    let telefone = e.target.value.replace(/\D/g, ""); // Remove todos os caracteres não numéricos

    // Limita o número de dígitos para 11 (DDD + número)
    if (telefone.length > 11) {
      telefone = telefone.slice(0, 11);
    }

    // Aplica a máscara conforme o tamanho do valor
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
  });
});

function previewImage(event) {
  const preview = document.getElementById("preview");
  const fileLabel = document.getElementById("file-label");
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

document.addEventListener("DOMContentLoaded", () => {
  const toggleLoginButton = document.getElementById("login-button");
  const toggleCadastroButton = document.getElementById("cadastro-form-button");
  const cadastroContainer = document.querySelector(".form-container");
  const loginContainer = document.querySelector(".form-container-2");

  function toggleForm(showContainer, hideContainer) {
    hideContainer.classList.remove("show-fade");
    hideContainer.classList.add("hidden");

    setTimeout(() => {
      hideContainer.classList.add("hidden");
      showContainer.classList.remove("hidden");
      showContainer.classList.add("show-fade");
    }, 50); // Tempo suficiente para aplicar a classe "hidden" ao inativo
  }

  toggleLoginButton.addEventListener("click", () => {
    toggleForm(loginContainer, cadastroContainer);
  });

  toggleCadastroButton.addEventListener("click", () => {
    toggleForm(cadastroContainer, loginContainer);
  });
});

const hamburgerMenu = document.querySelector(".hamburger-menu");
const navbar = document.querySelector(".navbar");

hamburgerMenu.addEventListener("click", () => {
  navbar.classList.toggle("active");
});
