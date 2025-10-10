function escreva() {
    var nome = document.getElementById("nome").value;
    var idade = document.getElementById("idade").value;

    console.log(typeof nome, typeof idade);

    var onome = document.getElementById("oNome");
    var aidade = document.getElementById("aidade");

    onome.textContent = nome;
    onome.style.color = "green";

    aidade.textContent = idade;
    aidade.style.color = "red"; 
}
