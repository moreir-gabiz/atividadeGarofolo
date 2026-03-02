function enviar() {

    let nome = document.getElementById("nome").value;

    if (nome.length < 3) {
        alert("Erro: O nome deve ter pelo menos 3 caracteres!");
        return;
    }

    let partes = nome.trim().split(" ");

    let primeiroNome = partes[0];
    let ultimoNome = partes[partes.length - 1];

    let nomeFormatado = primeiroNome + " " + ultimoNome;

    let urgencia = document.getElementById("urgencia").value;

    let dias;

    if (urgencia === "Alta") {
        dias = 2;
    } else if (urgencia === "Média") {
        dias = 7;
    } else {
        dias = 10;
    }

    
    let hoje = new Date();
    hoje.setDate(hoje.getDate() + dias);

    let prazo = hoje.toLocaleDateString();

    document.getElementById("ticker").innerHTML =
        "Chamado de " + nomeFormatado +
        " | Urgência: " + urgencia +
        " | Prazo: " + prazo;
}