let tarefas = [];
let index = 0;
let editandoId = null;

function save() {
    let tarefa = document.getElementById("tarefa").value;

    if (tarefa === "") return;

    let entradaOBJ = { id: index, texto: tarefa };
    index++;

    tarefas.push(entradaOBJ);

    document.getElementById("tarefa").value = "";

    show();
}

function show() {          
    let ul = document.getElementById("hw");
    let html = "";

    tarefas.forEach(element => {

        let botoes = "";

        if (editandoId === element.id) {
         
            botoes = `<button disabled>Editando...</button>`;
        } else {
            botoes = `
                <button onclick="abrirEditar(${element.id})">Editar</button>
                <button onclick="deletar(${element.id})">Deletar</button>
            `;
        }

        html += `
        <li>
            ${element.texto}
            ${botoes}
        </li>`;
    });

    ul.innerHTML = html;
}

function abrirEditar(id) {
    editandoId = id;

    let result = tarefas.find(obj => obj.id === id);

    let html = `
        <h3>Editando tarefa</h3>
        <input type="text" id="tarefaEditar" value="${result.texto}">
        <button onclick="salvarEdicao(${id})">Salvar</button>
    `;

    document.getElementById("editar").innerHTML = html;

    show();
}

function salvarEdicao(id) {
    let tarefaEditada = document.getElementById("tarefaEditar").value;

    let result = tarefas.find(obj => obj.id === id);
    result.texto = tarefaEditada;

    editandoId = null;

    document.getElementById("editar").innerHTML = "";

    show();
}

function deletar(id) {
    tarefas = tarefas.filter(obj => obj.id !== id);
    show();
}