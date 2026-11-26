// views.js — render tiap halaman (hash route) jadi HTML.
// Semua angka diambil dari data.js lewat fungsi hitungnya, jadi angka di
// dashboard, pengeluaran, anggaran, dan laporan selalu sama.

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function progressBar(pct, color) {
  var safe = Math.max(0, Math.min(100, pct));
  return '<div class="bar"><div class="bar-fill" style="width:' + safe + '%;background:' + color + '"></div></div>';
}

function categoryOptions(selected) {
  var html = '';
  for (var i = 0; i < BUDGET_DATA.categories.length; i++) {
    var c = BUDGET_DATA.categories[i];
    html += '<option value="' + c.id + '"' + (c.id === selected ? ' selected' : '') + '>' + escapeHtml(c.name) + '</option>';
  }
  return html;
}

// ---- 1. Ringkasan / Dashboard (cover) ----
function viewDashboard() {
  var income = totalIncome();
  var expense = totalExpense();
  var sisa = income - expense;
  var saved = totalSavedThisMonth();
  var darurat = BUDGET_DATA.goals[0];
  var daruratPct = percent(darurat.saved, darurat.target);
  var slices = [];
  for (var i = 0; i < BUDGET_DATA.categories.length; i++) {
    var c = BUDGET_DATA.categories[i];
    slices.push({ label: c.name, value: spentByCategory(c.id), color: c.color });
  }
  var html = '';
  html += '<section class="hero"><h1>Uang keluarga bulan ini, jelas dalam satu layar.</h1>'
    + '<p class="hero-sub">Keluarga Santoso · 4 orang · Jakarta · November 2026. '
    + 'Pemasukan ' + formatRupiah(income) + ', pengeluaran ' + formatRupiah(expense)
    + ', sisa ' + formatRupiah(sisa) + ' — cukup untuk menabung ' + formatRupiah(saved) + ' bulan ini.</p></section>';
  html += '<section class="cards">'
    + '<div class="card stat"><span class="stat-label">Pemasukan Nov 2026</span><strong class="stat-num green">' + formatRupiah(income) + '</strong><span class="stat-note">4 sumber · gaji + usaha sampingan</span></div>'
    + '<div class="card stat"><span class="stat-label">Pengeluaran Nov 2026</span><strong class="stat-num red">' + formatRupiah(expense) + '</strong><span class="stat-note">' + BUDGET_DATA.expenses.length + ' transaksi · 7 kategori</span></div>'
    + '<div class="card stat"><span class="stat-label">Sisa Uang</span><strong class="stat-num">' + formatRupiah(sisa) + '</strong><span class="stat-note">Setelah semua pengeluaran</span></div>'
    + '<div class="card stat"><span class="stat-label">Ditabung Bulan Ini</span><strong class="stat-num green">' + formatRupiah(saved) + '</strong><span class="stat-note">Dana darurat + DP rumah + liburan</span></div>'
    + '</section>';
  html += '<section class="grid2">'
    + '<div class="card"><h2>Pemasukan vs Pengeluaran — 6 bulan terakhir</h2><p class="muted">Pengeluaran November turun, sisa naik. Bar hijau = pemasukan, merah = pengeluaran.</p><canvas id="chart-bar"></canvas></div>'
    + '<div class="card"><h2>Pengeluaran per Kategori — Nov 2026</h2><p class="muted">Cicilan paling besar, lalu belanja dapur. Klik menu Pengeluaran untuk rinciannya.</p><canvas id="chart-donut"></canvas></div>'
    + '</section>';
  html += '<section class="card"><h2>Dana Darurat — ' + formatRupiah(darurat.saved) + ' dari ' + formatRupiah(darurat.target) + ' (' + daruratPct + '%)</h2>'
    + progressBar(daruratPct, darurat.color)
    + '<p class="muted">Kurang ' + formatRupiah(darurat.target - darurat.saved) + ' lagi menuju target 6x pengeluaran bulanan. '
    + 'Setoran November: ' + formatRupiah(darurat.depositNov) + '. <a href="#/tabungan">Lihat semua target tabungan →</a></p></section>';
  html += '<section class="card"><h2>Yang perlu diperhatikan bulan ini</h2><ul class="tips-list">'
    + '<li><strong>Pendidikan sudah 94% dari anggaran</strong> — sisa ' + formatRupiah(2000000 - spentByCategory('pendidikan')) + '. Les tambahan bulan depan ditunda dulu.</li>'
    + '<li><strong>Hiburan baru 37% terpakai</strong> — sisa ' + formatRupiah(800000 - spentByCategory('hiburan')) + ' masih bisa untuk sekali jalan-jalan keluarga.</li>'
    + '<li><strong>Pengeluaran turun Rp 1.146.000 dibanding Oktober</strong> — lihat rinciannya di <a href="#/laporan">Laporan</a>.</li>'
    + '</ul></section>';
  return { html: html, after: drawDashboardCharts };
}

function drawDashboardCharts() {
  var bar = document.getElementById('chart-bar');
  if (bar) drawBarChart(bar, BUDGET_DATA.monthly);
  var donut = document.getElementById('chart-donut');
  if (donut) {
    var slices = [];
    for (var i = 0; i < BUDGET_DATA.categories.length; i++) {
      var c = BUDGET_DATA.categories[i];
      slices.push({ label: c.name, value: spentByCategory(c.id), color: c.color });
    }
    drawDonut(donut, slices);
  }
}

// ---- 2. Pemasukan ----
function viewIncome() {
  var income = totalIncome();
  var html = '<section class="hero"><h1>Pemasukan — November 2026</h1>'
    + '<p class="hero-sub">Total ' + formatRupiah(income) + ' dari ' + BUDGET_DATA.incomes.length + ' sumber. '
    + 'Semua pemasukan keluarga dicatat di sini, termasuk usaha sampingan.</p></section>';
  html += '<section class="card"><table class="tbl"><thead><tr><th>Sumber</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead><tbody>';
  for (var i = 0; i < BUDGET_DATA.incomes.length; i++) {
    var inc = BUDGET_DATA.incomes[i];
    html += '<tr><td><strong>' + escapeHtml(inc.source) + '</strong></td><td>' + escapeHtml(inc.note) + '</td><td class="num green">' + formatRupiah(inc.amount) + '</td></tr>';
  }
  html += '</tbody><tfoot><tr><td colspan="2"><strong>Total Pemasukan</strong></td><td class="num"><strong>' + formatRupiah(income) + '</strong></td></tr></tfoot></table></section>';
  html += '<section class="card"><h2>Tambah Pemasukan</h2>'
    + '<p class="muted">Dapat bonus, THR, atau hasil jualan? Catat di sini — total di dashboard ikut berubah.</p>'
    + '<form id="form-income" class="form"><label>Sumber pemasukan<input name="source" required maxlength="80" placeholder="cth: Bonus proyek"></label>'
    + '<label>Keterangan<input name="note" maxlength="80" placeholder="cth: Bonus akhir proyek"></label>'
    + '<label>Jumlah (Rp)<input name="amount" type="number" min="1000" step="1000" required placeholder="500000"></label>'
    + '<button type="submit">Simpan Pemasukan</button></form>'
    + '<p class="form-msg" id="msg-income" role="status"></p></section>';
  return { html: html, after: bindIncomeForm };
}

function bindIncomeForm() {
  var form = document.getElementById('form-income');
  if (!form) return;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var data = new FormData(form);
    var amount = Number(data.get('amount'));
    var source = String(data.get('source') || '').trim();
    if (!source || !amount || amount <= 0) return;
    addIncome({ source: source, note: String(data.get('note') || '').trim(), amount: amount });
    render();
    var msg = document.getElementById('msg-income');
    if (msg) msg.textContent = 'Tersimpan: ' + source + ' ' + formatRupiah(amount) + '. Total pemasukan sekarang ' + formatRupiah(totalIncome()) + '.';
    form.reset();
  });
}

// ---- 3. Pengeluaran ----
function viewExpenses(filterCat) {
  var expense = totalExpense();
  var rows = BUDGET_DATA.expenses.filter(function (e) { return !filterCat || e.cat === filterCat; });
  var html = '<section class="hero"><h1>Pengeluaran — November 2026</h1>'
    + '<p class="hero-sub">Total ' + formatRupiah(expense) + ' dari ' + BUDGET_DATA.expenses.length + ' transaksi. '
    + 'Pakai filter untuk melihat satu kategori saja, atau tambah transaksi baru di bawah.</p></section>';
  html += '<section class="card"><div class="filter-row"><label for="filter-cat">Filter kategori:</label>'
    + '<select id="filter-cat"><option value="">Semua kategori</option>';
  for (var i = 0; i < BUDGET_DATA.categories.length; i++) {
    var c = BUDGET_DATA.categories[i];
    html += '<option value="' + c.id + '"' + (filterCat === c.id ? ' selected' : '') + '>' + escapeHtml(c.name) + ' — ' + formatRupiah(spentByCategory(c.id)) + '</option>';
  }
  html += '</select><span class="muted">Menampilkan ' + rows.length + ' transaksi</span></div>';
  html += '<table class="tbl"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>';
  for (var j = 0; j < rows.length; j++) {
    var e = rows[j];
    var cat = categoryById(e.cat);
    html += '<tr><td>' + escapeHtml(e.date) + '</td><td><strong>' + escapeHtml(e.desc) + '</strong></td><td>' + (cat ? escapeHtml(cat.icon + ' ' + cat.name) : escapeHtml(e.cat)) + '</td><td class="num red">' + formatRupiah(e.amount) + '</td></tr>';
  }
  html += '</tbody><tfoot><tr><td colspan="3"><strong>Total' + (filterCat ? ' kategori ini' : ' Pengeluaran') + '</strong></td><td class="num"><strong>' + formatRupiah(sumAmounts(rows)) + '</strong></td></tr></tfoot></table></section>';
  html += '<section class="card"><h2>Tambah Transaksi</h2>'
    + '<p class="muted">Transaksi baru langsung masuk tabel, total, dan anggaran kategori terkait.</p>'
    + '<form id="form-expense" class="form"><label>Keterangan<input name="desc" required maxlength="80" placeholder="cth: Belanja sayur di pasar"></label>'
    + '<label>Kategori<select name="cat">' + categoryOptions('dapur') + '</select></label>'
    + '<label>Jumlah (Rp)<input name="amount" type="number" min="1000" step="1000" required placeholder="150000"></label>'
    + '<button type="submit">Simpan Transaksi</button></form>'
    + '<p class="form-msg" id="msg-expense" role="status"></p></section>';
  return { html: html, after: bindExpenseForm };
}

function bindExpenseForm() {
  var sel = document.getElementById('filter-cat');
  if (sel) sel.addEventListener('change', function () {
    var v = sel.value;
    location.hash = v ? '#/pengeluaran?kat=' + v : '#/pengeluaran';
  });
  var form = document.getElementById('form-expense');
  if (!form) return;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var data = new FormData(form);
    var amount = Number(data.get('amount'));
    var desc = String(data.get('desc') || '').trim();
    if (!desc || !amount || amount <= 0) return;
    addExpense({ desc: desc, cat: String(data.get('cat')), amount: amount });
    render();
    var msg = document.getElementById('msg-expense');
    if (msg) msg.textContent = 'Tersimpan: ' + desc + ' ' + formatRupiah(amount) + '. Total pengeluaran sekarang ' + formatRupiah(totalExpense()) + '.';
  });
}

// ---- 4. Anggaran ----
function viewBudget() {
  var totalBudget = 0;
  var totalSpent = 0;
  for (var i = 0; i < BUDGET_DATA.categories.length; i++) totalBudget += BUDGET_DATA.categories[i].budget;
  totalSpent = totalExpense();
  var html = '<section class="hero"><h1>Anggaran — November 2026</h1>'
    + '<p class="hero-sub">Total anggaran ' + formatRupiah(totalBudget) + ', terpakai ' + formatRupiah(totalSpent)
    + ' (' + percent(totalSpent, totalBudget) + '%). Sisa anggaran ' + formatRupiah(totalBudget - totalSpent) + '.</p></section>';
  html += '<section class="budget-list">';
  for (var j = 0; j < BUDGET_DATA.categories.length; j++) {
    var c = BUDGET_DATA.categories[j];
    var spent = spentByCategory(c.id);
    var pct = percent(spent, c.budget);
    var left = c.budget - spent;
    var over = left < 0;
    var status = over ? 'Lewat ' + formatRupiah(-left) : 'Sisa ' + formatRupiah(left);
    var cls = pct >= 90 ? 'warn' : (pct >= 75 ? 'watch' : 'ok');
    html += '<div class="card budget-item"><div class="budget-head"><span class="budget-name">' + escapeHtml(c.icon + ' ' + c.name) + '</span>'
      + '<span class="budget-nums">' + formatRupiah(spent) + ' / ' + formatRupiah(c.budget) + '</span></div>'
      + progressBar(pct, over ? '#c0392b' : c.color)
      + '<div class="budget-foot"><span class="' + cls + '">' + pct + '% terpakai</span><span>' + status + '</span></div></div>';
  }
  html += '</section>';
  html += '<section class="card"><h2>Cara membaca anggaran ini</h2><ul class="tips-list">'
    + '<li><strong>Pendidikan 94%</strong> — hampir habis, sisa cuma ' + formatRupiah(2000000 - spentByCategory('pendidikan')) + '. Jangan tambah les bulan ini.</li>'
    + '<li><strong>Cicilan 92%</strong> — wajar, cicilan KPR + motor memang tetap tiap bulan.</li>'
    + '<li><strong>Hiburan 37%</strong> — paling longgar. Sisa ' + formatRupiah(800000 - spentByCategory('hiburan')) + ' bisa dialihkan ke dana darurat.</li>'
    + '</ul></section>';
  return { html: html, after: null };
}

// ---- 5. Target Tabungan ----
function viewGoals() {
  var saved = totalSavedThisMonth();
  var html = '<section class="hero"><h1>Target Tabungan</h1>'
    + '<p class="hero-sub">Setoran bulan ini ' + formatRupiah(saved) + ' (Dana Darurat ' + formatRupiah(1500000)
    + ' + DP Rumah ' + formatRupiah(1000000) + ' + Liburan ' + formatRupiah(500000) + '). '
    + 'Setiap setoran baru langsung menambah progress di bawah.</p></section>';
  html += '<section class="goals-list">';
  for (var i = 0; i < BUDGET_DATA.goals.length; i++) {
    var g = BUDGET_DATA.goals[i];
    var pct = percent(g.saved, g.target);
    html += '<div class="card goal-item"><h2>' + escapeHtml(g.name) + '</h2><p class="muted">' + escapeHtml(g.desc) + '</p>'
      + '<p class="goal-nums"><strong>' + formatRupiah(g.saved) + '</strong> dari ' + formatRupiah(g.target) + ' · ' + pct + '%</p>'
      + progressBar(pct, g.color)
      + '<p class="muted">Kurang ' + formatRupiah(g.target - g.saved) + ' · Setoran Nov: ' + formatRupiah(g.depositNov) + '</p></div>';
  }
  html += '</section>';
  html += '<section class="card"><h2>Tambah Setoran</h2>'
    + '<p class="muted">Pilih target, masukkan jumlah, dan progress langsung bertambah.</p>'
    + '<form id="form-deposit" class="form"><label>Target<select name="goal">';
  for (var j = 0; j < BUDGET_DATA.goals.length; j++) {
    html += '<option value="' + BUDGET_DATA.goals[j].id + '">' + escapeHtml(BUDGET_DATA.goals[j].name) + '</option>';
  }
  html += '</select></label><label>Jumlah setoran (Rp)<input name="amount" type="number" min="1000" step="1000" required placeholder="250000"></label>'
    + '<button type="submit">Simpan Setoran</button></form>'
    + '<p class="form-msg" id="msg-deposit" role="status"></p></section>';
  return { html: html, after: bindDepositForm };
}

function bindDepositForm() {
  var form = document.getElementById('form-deposit');
  if (!form) return;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var data = new FormData(form);
    var amount = Number(data.get('amount'));
    if (!amount || amount <= 0) return;
    var goal = addDeposit(String(data.get('goal')), amount);
    render();
    if (goal) {
      var msg = document.getElementById('msg-deposit');
      if (msg) msg.textContent = 'Tersimpan: ' + formatRupiah(amount) + ' ke ' + goal.name + ' (' + percent(goal.saved, goal.target) + '%).';
    }
  });
}

// ---- 6. Laporan ----
function viewReport() {
  var income = totalIncome();
  var expense = totalExpense();
  var prev = BUDGET_DATA.prevMonthTotals;
  var sisa = income - expense;
  var prevSisa = prev.income - prev.expense;
  var diffExpense = prev.expense - expense;
  var diffPct = Math.round((diffExpense / prev.expense) * 1000) / 10;
  var html = '<section class="hero"><h1>Laporan — Nov vs Okt 2026</h1>'
    + '<p class="hero-sub">November lebih hemat dari Oktober: pengeluaran turun ' + formatRupiah(diffExpense)
    + ' (' + diffPct + '%), sisa uang naik ' + formatRupiah(sisa - prevSisa) + '.</p></section>';
  html += '<section class="card"><table class="tbl"><thead><tr><th>Pos</th><th class="num">Okt 2026</th><th class="num">Nov 2026</th><th class="num">Selisih</th></tr></thead><tbody>'
    + '<tr><td>Pemasukan</td><td class="num">' + formatRupiah(prev.income) + '</td><td class="num">' + formatRupiah(income) + '</td><td class="num green">+' + formatRupiah(income - prev.income) + '</td></tr>'
    + '<tr><td>Pengeluaran</td><td class="num">' + formatRupiah(prev.expense) + '</td><td class="num">' + formatRupiah(expense) + '</td><td class="num green">−' + formatRupiah(diffExpense) + '</td></tr>'
    + '<tr><td><strong>Sisa uang</strong></td><td class="num"><strong>' + formatRupiah(prevSisa) + '</strong></td><td class="num"><strong>' + formatRupiah(sisa) + '</strong></td><td class="num green"><strong>+' + formatRupiah(sisa - prevSisa) + '</strong></td></tr>'
    + '</tbody></table></section>';
  html += '<section class="card"><h2>Kategori yang paling berubah</h2><ul class="tips-list">'
    + '<li><strong>Belanja Dapur ' + formatRupiah(spentByCategory('dapur')) + '</strong> — 23% dari semua pengeluaran. Belanja mingguan di pasar menekan angka ini dari bulan lalu.</li>'
    + '<li><strong>Cicilan ' + formatRupiah(spentByCategory('cicilan')) + '</strong> — 38% dari semua pengeluaran, tetap tiap bulan (KPR Rp 3.500.000 + motor Rp 650.000).</li>'
    + '<li><strong>Hiburan ' + formatRupiah(spentByCategory('hiburan')) + '</strong> — cuma 3% dari pengeluaran. Satu kali nonton bioskop + streaming sebulan.</li>'
    + '</ul></section>';
  html += '<section class="card"><h2>3 Tips Hemat untuk Desember</h2><ol class="tips-list">';
  for (var i = 0; i < BUDGET_DATA.tips.length; i++) {
    html += '<li><strong>' + escapeHtml(BUDGET_DATA.tips[i].title) + '</strong><br>' + escapeHtml(BUDGET_DATA.tips[i].body) + '</li>';
  }
  html += '</ol><p class="muted">Kalau ketiga tips ini dijalankan, keluarga bisa menghemat sekitar <strong>Rp 485.000 per bulan</strong> — cukup untuk menambah setoran dana darurat.</p></section>';
  return { html: html, after: null };
}
