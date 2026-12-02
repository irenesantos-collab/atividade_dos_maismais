let saldo = 0;

function adicionar() {

    let descricao = document.getElementById("descricao").value;
    let valor = Number(document.getElementById("valor").value);
    let tipo = document.getElementById("tipo").value;

    if (descricao === "" || valor <= 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    if (tipo === "receita") {
        saldo = saldo + valor;
    } else {
        saldo = saldo - valor;
    }

    document.getElementById("saldo").innerText =
        saldo.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    let item = document.createElement("li");

    item.innerText = descricao + " - " +
        valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        }) + " (" + tipo + ")";

    document.getElementById("lista").appendChild(item);

    document.getElementById("descricao").value = "";
    document.getElementById("valor").value = "";
}