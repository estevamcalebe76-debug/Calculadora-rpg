// Pega todas as caixinhas de cada coluna
const valores = document.querySelectorAll('.valor');
const dados   = document.querySelectorAll('.dado');
const mods    = document.querySelectorAll('.mod');
const totais  = document.querySelectorAll('.total');

// 1. Rola o dado escolhido no menu do topo (D4, D6, D8, D10, D12, D20 ou D100)
function rodarDado() {
  let ladosDoDado = Number(document.getElementById('tipo-dado').value);

  for (let i = 0; i < 6; i++) {
    dados[i].value = Math.floor(Math.random() * ladosDoDado) + 1;
  }
}

// 2. Soma VALOR + DADO + MOD (você digita o MOD livremente, sem cálculo automático)
function calcular() {
  for (let i = 0; i < 6; i++) {
    let numeroValor = Number(valores[i].value) || 0;
    let numeroDado  = Number(dados[i].value)   || 0;
    let numeroMod   = Number(mods[i].value)    || 0;

    totais[i].innerText = numeroValor + numeroDado + numeroMod;
  }
}

// 3. Limpa todas as caixinhas
function resetar() {
  for (let i = 0; i < 6; i++) {
    valores[i].value = '';
    dados[i].value = '';
    mods[i].value = '';
    totais[i].innerText = '';
  }
}
