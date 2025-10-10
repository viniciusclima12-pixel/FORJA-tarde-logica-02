function escreva() {
    var nomePET = document.getElementById("nomePET").value
    var tipoDePET = document.getElementById("tipoDePET").value
    var idadePET = document.getElementById("idadeDoPET").value
    var racaPET = document.getElementById("racaPET").value
    var nacioPET = document.getElementById("nacioPET").value

    var nome = document.getElementById("nome")
    var tipo = document.getElementById("tipo")
    var idade = document.getElementById("idade")
    var raca = document.getElementById("raca")
    var nacio = document.getElementById("nacio")

    nome.textContent = "Nome: " + nomePET;
    tipo.textContent = "Tipo: " + tipoDePET;
    idade.textContent = "Idade: " + idadePET;
    raca.textContent = "Raça: " + racaPET;
    nacio.textContent = "Nacionalidade: " + nacioPET;

    console.log(nomePET, tipoDePET, idadePET, racaPET, nacioPET);
}

