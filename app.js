let amigos = [];

function adicionarAmigo(){

let inputAmigo = document.getElementById("amigo");
let nomeAmigo = inputAmigo.value.trim();

if (nomeAmigo === "") {
    alert ("Digite o nome de um amigo:");
    return;
}

amigos.push(nomeAmigo);
inputAmigo.value = "";
inputAmigo.focus();
}

function sortearAmigo() {
      // Validar se há amigos disponíveis
      if (amigos.length === 0) {
        document.getElementById("resultado").innerHTML = "Não há amigos para sortear.";
        return;
      }

      // Gerar um índice aleatório
      const indiceAleatorio = Math.floor(Math.random() * amigos.length);

      // Obter o nome sorteado
      const amigoSorteado = amigos[indiceAleatorio];

      // Mostrar o resultado
      document.getElementById("resultado").innerHTML = `O amigo sorteado foi: <strong>${amigoSorteado}</strong>`;
      
      // Zerar a lista após sorteio
      amigos = [];
    }
