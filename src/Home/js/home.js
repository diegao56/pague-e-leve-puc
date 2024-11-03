document.addEventListener("DOMContentLoaded", function () {
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
  const entrarButton = document.querySelector(".navbar a:nth-child(3)")
  const doarButton = document.querySelector(".navbar a:nth-child(4)");

  if (usuarioLogado) {
    // Usuário está logado
    entrarButton.textContent = "Perfil";
    entrarButton.href = "/psg-ads-2024-2-p7-proj-tidai-t1-pegue-e-leve/src/Perfil/perfil.html";
    entrarButton.classList.add("perfil-estilo");
    entrarButton.classList.remove("entrar-estilo"); 
    doarButton.style.display = "inline-block"; // Exibe o botão "Doar"
  } else {
    // Usuário não está logado
    entrarButton.textContent = "Entrar";
    entrarButton.href = "/psg-ads-2024-2-p7-proj-tidai-t1-pegue-e-leve/src/Cadastro-Usuario/cadastro.html";
    entrarButton.classList.add("entrar-estilo"); 
    entrarButton.classList.remove("perfil-estilo");
    doarButton.style.display = "none"; // Oculta o botão "Doar"
  }

  let currentIndex = 0;
  const slides = document.querySelectorAll(".carousel-slide");
  const totalSlides = slides.length;

  const prevButton = document.querySelector(".prev");
  const nextButton = document.querySelector(".next");

  function updateSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) {
        slide.classList.add("active");
      }
    });
  }

  function showNextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlide(currentIndex);
  }

  function showPrevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlide(currentIndex);
  }

  nextButton.addEventListener("click", showNextSlide);
  prevButton.addEventListener("click", showPrevSlide);

  setInterval(showNextSlide, 5000);
});
