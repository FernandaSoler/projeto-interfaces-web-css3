const modal = document.querySelector("#modal");
const btnAbrir = document.querySelector(".btn-abrir-modal");
const btnFechar = document.querySelector(".btn-fechar-modal");
const backdrop = document.querySelector(".modal-backdrop");

function abrirModal() {
    modal.classList.add("is-visible");
}

function fecharModal() {
    modal.classList.remove("is-visible");
}

btnAbrir.addEventListener("click", abrirModal);
btnFechar.addEventListener("click", fecharModal);
backdrop.addEventListener("click", fecharModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharModal();
});
