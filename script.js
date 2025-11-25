const btnMenu = document.getElementById("btn-menu");
const sidebar = document.querySelector(".sidebar");
const toggleTema = document.getElementById("toggle-tema");

// Abrir/cerrar sidebar
btnMenu.addEventListener("click", () => {
  sidebar.classList.toggle("oculta");
});

// Cambiar tema
toggleTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleTema.textContent = "☀ Modo claro";
  } else {
    toggleTema.textContent = "🌙 Modo oscuro";
  }
});

// Simulación de carga
setTimeout(() => {
  document.querySelector(".loading").classList.remove("loading");
}, 2000);
