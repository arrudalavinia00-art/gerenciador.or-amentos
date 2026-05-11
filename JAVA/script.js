let tarefas = [];

function addTask() {

  const nome =
    document.getElementById("nome").value;

  const horas = Number(
    document.getElementById("horas").value
  );

  const valor = Number(
    document.getElementById("valor").value
  );

  const desconto = Number(
    document.getElementById("desconto").value
  ) || 0;

  const urgencia = Number(
    document.getElementById("urgencia").value
  );

  if (!nome || horas <= 0 || valor <= 0) {

    alert("Preencha corretamente!");

    return;
  }

  tarefas.push({
    nome,
    horas,
    valor,
    desconto,
    urgencia
  });

  limpar();

  render();
}

function render() {

  const lista =
    document.getElementById("lista");

  lista.innerHTML = "";

  let totalGeral = 0;

  tarefas.forEach((t, i) => {

    // VALOR BASE
    let valorBase =
      t.horas * t.valor;

    // VALOR COM URGÊNCIA
    let valorUrgencia =
      valorBase + (
        valorBase * (t.urgencia / 100)
      );

    // VALOR DESCONTO
    let valorDesconto =
      valorUrgencia * (t.desconto / 100);

    // TOTAL FINAL
    let total =
      valorUrgencia - valorDesconto;

    totalGeral += total;

    // TEXTO URGÊNCIA
    let textoUrgencia = "";

    if (t.urgencia == 0) {

      textoUrgencia =
        "Sem urgência (0%)";
    }

    else if (t.urgencia == 20) {

      textoUrgencia =
        "Com urgência (+20%)";
    }

    else {

      textoUrgencia =
        "Muita urgência (+50%)";
    }

    lista.innerHTML += `

      <tr>

        <td>${t.nome}</td>

        <td>${t.horas}h</td>

        <td>
          R$ ${t.valor.toFixed(2)}
        </td>

        <td>
          ${t.desconto}%
        </td>

        <td>
          ${textoUrgencia}
        </td>

        <td>
          R$ ${total.toFixed(2)}
        </td>

        <td>

          <button onclick="verResumo(${i})">
            Ver
          </button>

          <button onclick="remover(${i})">
            X
          </button>

        </td>

      </tr>

    `;
  });

  document.getElementById("total").innerText =
    "R$ " + totalGeral.toFixed(2);
}

function verResumo(i) {

  const t = tarefas[i];

  // VALOR BASE
  let valorBase =
    t.horas * t.valor;

  // COM URGÊNCIA
  let valorUrgencia =
    valorBase + (
      valorBase * (t.urgencia / 100)
    );

  // DESCONTO
  let valorDesconto =
    valorUrgencia * (t.desconto / 100);

  // TOTAL FINAL
  let total =
    valorUrgencia - valorDesconto;

  // TEXTO URGÊNCIA
  let textoUrgencia = "";

  if (t.urgencia == 0) {

    textoUrgencia =
      "Sem urgência (0%)";
  }

  else if (t.urgencia == 20) {

    textoUrgencia =
      "Com urgência (+20%)";
  }

  else {

    textoUrgencia =
      "Muita urgência (+50%)";
  }

  // ABRIR RESUMO
  document
    .getElementById("resumo")
    .classList.remove("hidden");

  // PREENCHER DADOS
  document.getElementById("rHoras").innerText =
    t.horas + "h";

  document.getElementById("rTarefas").innerText =
    t.nome;

  document.getElementById("rMedia").innerText =
    "R$ " + t.valor.toFixed(2);

  document.getElementById("rDesconto").innerText =
    t.desconto + "%";

  document.getElementById("rUrgencia").innerText =
    textoUrgencia;

  document.getElementById("rBase").innerText =
    "R$ " + valorBase.toFixed(2);

  document.getElementById("rUrgenciaValor").innerText =
    "R$ " + valorUrgencia.toFixed(2);

  document.getElementById("rDescontoValor").innerText =
    "- R$ " + valorDesconto.toFixed(2);

  document.getElementById("rTotal").innerText =
    total.toFixed(2);
}

function fecharResumo() {

  document
    .getElementById("resumo")
    .classList.add("hidden");
}

function remover(i) {

  tarefas.splice(i, 1);

  render();
}

function limpar() {

  document.getElementById("nome").value = "";

  document.getElementById("horas").value = "";

  document.getElementById("valor").value = "";

  document.getElementById("desconto").value = "";

  document.getElementById("urgencia").value = "0";
}