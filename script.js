let lista = document.getElementById("lista")

let tarefas = []

let tarefasSalvas = localStorage.getItem("tarefas")

if(tarefasSalvas){

tarefas = JSON.parse(tarefasSalvas)

tarefas.forEach(function(tarefa){

criarTarefa(tarefa)

})

}

function adicionar(){

let input = document.getElementById("tarefa")

if(input.value === ""){
alert("Digite uma tarefa!")
return
}

criarTarefa(input.value)

tarefas.push(input.value)

localStorage.setItem("tarefas", JSON.stringify(tarefas))

input.value = ""

}

function criarTarefa(texto){

let item = document.createElement("li")

item.textContent = texto

item.onclick = function(){
item.classList.toggle("concluida")
}

let botao = document.createElement("button")

botao.textContent = "❌"

botao.onclick = function(){

item.remove()

}

item.appendChild(botao)

lista.appendChild(item)

}