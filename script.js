const $ = id => document.querySelector(id);

function money(value) {
  return `$${Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
}

function calculate() {
  const entry = Number($("#entry").value);
  const size = Number($("#size").value);
  const leverage = Number($("#leverage").value);
  const feeRate = Number($("#fee").value) / 100;
  const stop = Number($("#stop").value);

  const notional = entry * size;
  const margin = notional / leverage;
  const openFee = notional * feeRate;
  const closeFee = notional * feeRate;
  const stopLoss = Math.abs(entry - stop) * size;
  const totalRisk = stopLoss + openFee + closeFee;

  $("#results").innerHTML = `
    <h2>Result</h2>
    <p><span>Notional</span><strong>${money(notional)}</strong></p>
    <p><span>Estimated margin</span><strong>${money(margin)}</strong></p>
    <p><span>Round-trip fees</span><strong>${money(openFee + closeFee)}</strong></p>
    <p><span>Risk to stop</span><strong>${money(totalRisk)}</strong></p>
    <p><span>Risk / margin</span><strong>${((totalRisk / margin) * 100).toFixed(2)}%</strong></p>
  `;
}

$("#calc").addEventListener("click", calculate);
calculate();
