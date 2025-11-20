function calc() {
  let v = document.getElementById('tgInput').value;
  document.getElementById('lcResult').innerHTML = 'Вы получите: <b>'+(v*2)+' LC</b>';
}

document.getElementById('tgInput').addEventListener('input', calc);

document.getElementById('donateBtn').addEventListener('click', ()=>{
  let tg = Number(document.getElementById('tgInput').value);
  if (!tg || tg <= 0) return alert("Введите корректную сумму!");
  alert("Вы пополнили " + tg + "₸ и получили " + (tg*2) + " LC!");
});
