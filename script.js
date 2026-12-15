const formulario = document.getElementById("form-tarefa");
const campoTarefa = document.getElementById("nova-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const progresso = document.getElementById("progresso");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const texto = campoTarefa.value.trim();

    if (texto === "") {
        return;
    }

    const item = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const tarefa = document.createElement("span");
    tarefa.textContent = texto;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.type = "button";

    checkbox.addEventListener("change", function() {
        item.classList.toggle("concluida", checkbox.checked);
        atualizarProgresso();
    });

    botaoExcluir.addEventListener("click", function() {
        item.remove();
        atualizarProgresso();
    });

    item.append(checkbox, tarefa, botaoExcluir);
    listaTarefas.appendChild(item);

    campoTarefa.value = "";
    campoTarefa.focus();

    atualizarProgresso();
});

function atualizarProgresso() {
    const tarefas = listaTarefas.querySelectorAll("li");
    const concluidas = listaTarefas.querySelectorAll("li.concluida");

    if (tarefas.length === 0) {
        progresso.textContent = "Você ainda não tem tarefas.";
    } else {
        progresso.textContent =
            `${concluidas.length} de ${tarefas.length} tarefas concluídas.`;
    }
}