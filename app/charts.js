// charts.js — gambar chart di canvas vanilla, tanpa library.
// Dua fungsi: drawDonut (pengeluaran per kategori) dan drawBarChart
// (pemasukan vs pengeluaran 6 bulan). Semua angka datang dari data.js.

function setupCanvas(canvas, cssWidth, cssHeight) {
  var ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(cssWidth * ratio);
  canvas.height = Math.round(cssHeight * ratio);
  canvas.style.width = cssWidth + 'px';
  canvas.style.height = cssHeight + 'px';
  var ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, cssWidth, cssHeight);
  return ctx;
}

function drawDonut(canvas, slices) {
  var box = canvas.parentElement.getBoundingClientRect();
  var w = Math.min(box.width, 560);
  var h = 300;
  var ctx = setupCanvas(canvas, w, h);
  var cx = w / 2 - 70;
  var cy = h / 2;
  var radius = 105;
  var inner = 62;
  var total = 0;
  for (var i = 0; i < slices.length; i++) total += slices[i].value;
  if (!total) return;
  var start = -Math.PI / 2;
  for (var j = 0; j < slices.length; j++) {
    var frac = slices[j].value / total;
    var end = start + frac * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = slices[j].color;
    ctx.fill();
    start = end;
  }
  // Lubang tengah + label total
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = '#1d2b26';
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Total', cx, cy - 8);
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.fillText(formatShort(total), cx, cy + 12);
  // Legenda di kanan
  var lx = cx + radius + 26;
  var ly = 34;
  ctx.textAlign = 'left';
  ctx.font = '13px system-ui, sans-serif';
  for (var k = 0; k < slices.length; k++) {
    var y = ly + k * 34;
    ctx.fillStyle = slices[k].color;
    ctx.fillRect(lx, y - 10, 12, 12);
    ctx.fillStyle = '#1d2b26';
    ctx.fillText(slices[k].label, lx + 20, y);
    ctx.fillStyle = '#5c6b64';
    ctx.fillText(percent(slices[k].value, total) + '%', lx + 20, y + 15);
  }
}

function drawBarChart(canvas, months) {
  var box = canvas.parentElement.getBoundingClientRect();
  var w = Math.min(box.width, 640);
  var h = 300;
  var ctx = setupCanvas(canvas, w, h);
  var padLeft = 56;
  var padRight = 12;
  var padTop = 18;
  var padBottom = 34;
  var plotW = w - padLeft - padRight;
  var plotH = h - padTop - padBottom;
  var maxVal = 0;
  for (var i = 0; i < months.length; i++) {
    maxVal = Math.max(maxVal, months[i].income, months[i].expense);
  }
  maxVal = Math.ceil(maxVal / 5000000) * 5000000;
  // Garis grid + label sumbu Y
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#7a8a82';
  ctx.textAlign = 'right';
  for (var g = 0; g <= 4; g++) {
    var gy = padTop + (plotH * g) / 4;
    var val = maxVal * (1 - g / 4);
    ctx.strokeStyle = '#e3e8e4';
    ctx.beginPath();
    ctx.moveTo(padLeft, gy);
    ctx.lineTo(w - padRight, gy);
    ctx.stroke();
    ctx.fillText(formatShort(val), padLeft - 8, gy + 4);
  }
  // Batang berpasangan per bulan
  var groupW = plotW / months.length;
  var barW = Math.min(26, (groupW - 18) / 2);
  for (var m = 0; m < months.length; m++) {
    var gx = padLeft + m * groupW + (groupW - barW * 2 - 6) / 2;
    var inH = (months[m].income / maxVal) * plotH;
    var exH = (months[m].expense / maxVal) * plotH;
    ctx.fillStyle = '#2e7d5b';
    ctx.fillRect(gx, padTop + plotH - inH, barW, inH);
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(gx + barW + 6, padTop + plotH - exH, barW, exH);
    ctx.fillStyle = '#1d2b26';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(months[m].month, padLeft + m * groupW + groupW / 2, h - 12);
  }
  // Legenda
  ctx.textAlign = 'left';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#2e7d5b';
  ctx.fillRect(padLeft, 2, 12, 12);
  ctx.fillStyle = '#1d2b26';
  ctx.fillText('Pemasukan', padLeft + 18, 12);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(padLeft + 118, 2, 12, 12);
  ctx.fillStyle = '#1d2b26';
  ctx.fillText('Pengeluaran', padLeft + 136, 12);
}
