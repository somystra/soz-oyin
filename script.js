let ball = 0;

function yangiSavol() {
  const m = maqollar[Math.floor(Math.random() * maqollar.length)];
  document.getElementById("savol").textContent = m.boshi + " ...";
  // keyin variantlarni yaratamiz
}

yangiSavol();
