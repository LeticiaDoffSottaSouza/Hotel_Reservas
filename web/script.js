const url = "http://localhost:3000";
const params = new URLSearchParams(location.search);
const quartoId = params.get("id");
const pagina = location.pathname.includes("reservas") ? "reservas" : "quartos";

let idQuartoExcluir = null;
let idReservaExcluir = null;

if (pagina === "quartos") carregarQuartos();
if (pagina === "reservas" && quartoId) carregarReservasDoQuarto(quartoId);

function carregarQuartos() {
  fetch(url + "/quarto/listar")
    .then(r => r.json())
    .then(data => listarQuartos(data))
    .catch(() => alert("Erro ao conectar com a API"));
}

function listarQuartos(quartos) {
  const container = document.getElementById("listaQuartos");
  container.innerHTML = "";

  if (quartos.length === 0) {
    container.innerHTML = "<p>Nenhum quarto cadastrado ainda.</p>";
    return;
  }

  quartos.forEach(q => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>Quarto ${q.numero}</h3>
      <p><b>Tipo:</b> ${q.tipo}</p>
      <div class="botoes">
        <button onclick="location.href='reservas.html?id=${q.id}'">Ver Reservas</button>
        <button class="btn-danger" onclick="abrirModalExcluirQuarto(${q.id}, '${q.numero}')">Excluir</button>
      </div>
    `;
    container.appendChild(card);
  });
}

document.getElementById("formQuarto")?.addEventListener("submit", e => {
  e.preventDefault();

  fetch(url + "/quarto/cadastrar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      numero: document.getElementById("numero").value,
      tipo: document.getElementById("tipo").value
    })
  })
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(() => {
      alert("Quarto cadastrado!");
      document.getElementById("formQuarto").reset();
      document.getElementById("modalQuarto").classList.add("oculto");
      carregarQuartos();
    })
    .catch(() => alert("Erro ao cadastrar quarto"));
});

function abrirModalExcluirQuarto(id, numero) {
  idQuartoExcluir = id;
  document.getElementById("textoConfirmQuarto").innerText =
    `Deseja realmente excluir o quarto ${numero}?`;
  document.getElementById("modalConfirmQuarto").classList.add("ativo");
}

function fecharModalQuarto() {
  document.getElementById("modalConfirmQuarto").classList.remove("ativo");
  idQuartoExcluir = null;
}

function confirmarExcluirQuarto() {
  fetch(url + "/quarto/excluir/" + idQuartoExcluir, { method: "DELETE" })
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(() => {
      alert("Quarto excluído!");
      fecharModalQuarto();
      carregarQuartos();
    })
    .catch(() => alert("Erro ao excluir quarto"));
}

function carregarReservasDoQuarto(id) {
  fetch(url + "/quarto/buscar/" + id)
    .then(r => r.json())
    .then(q => {
      document.getElementById("tituloQuarto").innerText =
        `Reservas do Quarto ${q.numero}`;
      document.getElementById("infoQuarto").innerText =
        `Tipo: ${q.tipo}`;
    })
    .catch(() => location.href = "index.html");

  fetch(url + "/reserva/listar")
    .then(r => r.json())
    .then(data => {
      const reservas = data.filter(r => r.quartoId == id);
      listarReservas(reservas);
    })
    .catch(() => alert("Erro ao carregar reservas"));
}

function listarReservas(reservas) {
  const container = document.getElementById("listaReservas");
  container.innerHTML = "";

  if (reservas.length === 0) {
    container.innerHTML = "<p>Este quarto ainda não possui reservas.</p>";
    return;
  }

  reservas.forEach(r => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>Reserva #${r.id}</h3>
      <p><b>Hóspede:</b> ${r.hospede}</p>
      <p><b>Entrada:</b> ${new Date(r.data_entrada).toLocaleDateString("pt-BR")}</p>
      <p><b>Saída:</b> ${new Date(r.data_saida).toLocaleDateString("pt-BR")}</p>
      <div class="botoes">
        <button class="btn-danger" onclick="abrirModalExcluirReserva(${r.id})">Excluir</button>
      </div>
    `;
    container.appendChild(card);
  });
}

document.getElementById("formReserva")?.addEventListener("submit", e => {
  e.preventDefault();

  if (!quartoId) {
    alert("Quarto não selecionado!");
    return;
  }

  const dados = {
    hospede: document.getElementById("hospede").value,
    data_entrada: new Date(document.getElementById("dataEntrada").value).toISOString(),
    data_saida: new Date(document.getElementById("dataSaida").value).toISOString(),
    quartoId: Number(quartoId)
  };

  fetch(url + "/reserva/cadastrar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  })
    .then(async r => {
      if (!r.ok) {
        const err = await r.text();
        throw new Error(err);
      }
      return r.json();
    })
    .then(() => {
      alert("Reserva cadastrada!");
      document.getElementById("formReserva").reset();
      document.getElementById("modalReserva").classList.add("oculto");
      carregarReservasDoQuarto(quartoId);
    })
    .catch(err => {
      console.error(err);
      alert("Erro ao cadastrar reserva");
    });
});

function abrirModalExcluirReserva(id) {
  idReservaExcluir = id;
  document.getElementById("modalConfirmReserva").classList.add("ativo");
}

function fecharModalReserva() {
  document.getElementById("modalConfirmReserva").classList.remove("ativo");
  idReservaExcluir = null;
}

function confirmarExcluirReserva() {
  fetch(url + "/reserva/excluir/" + idReservaExcluir, { method: "DELETE" })
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(() => {
      alert("Reserva excluída!");
      fecharModalReserva();
      carregarReservasDoQuarto(quartoId);
    })
    .catch(() => alert("Erro ao excluir reserva"));
}