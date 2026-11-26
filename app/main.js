// main.js — router hash + state aplikasi AnggaranKita.
// Route: #/ (dashboard), #/pemasukan, #/pengeluaran, #/anggaran,
// #/tabungan, #/laporan. Tambahan user disimpan di localStorage kalau
// tersedia, kalau tidak dipakai memori saja (situs tetap jalan).

var STORE_KEY = 'anggarankita-v1';
var addedIncomes = [];
var addedExpenses = [];
var addedDeposits = [];

function loadStored() {
  try {
    var raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return;
    var parsed = JSON.parse(raw);
    if (parsed && parsed.incomes) addedIncomes = parsed.incomes;
    if (parsed && parsed.expenses) addedExpenses = parsed.expenses;
    if (parsed && parsed.deposits) addedDeposits = parsed.deposits;
    applyStored();
  } catch (err) {
    addedIncomes = [];
    addedExpenses = [];
    addedDeposits = [];
  }
}

function saveStored() {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify({
      incomes: addedIncomes,
      expenses: addedExpenses,
      deposits: addedDeposits
    }));
  } catch (err) {
    // localStorage tidak tersedia (mis. mode privat) — lanjut in-memory.
  }
}

function applyStored() {
  for (var i = 0; i < addedIncomes.length; i++) BUDGET_DATA.incomes.push(addedIncomes[i]);
  for (var j = 0; j < addedExpenses.length; j++) BUDGET_DATA.expenses.push(addedExpenses[j]);
  for (var k = 0; k < addedDeposits.length; k++) {
    var d = addedDeposits[k];
    for (var g = 0; g < BUDGET_DATA.goals.length; g++) {
      if (BUDGET_DATA.goals[g].id === d.goalId) {
        BUDGET_DATA.goals[g].saved += d.amount;
        BUDGET_DATA.goals[g].depositNov += d.amount;
      }
    }
  }
}

function addIncome(entry) {
  var item = {
    id: 'in-u' + Date.now(),
    source: entry.source,
    note: entry.note || 'Ditambahkan manual',
    amount: entry.amount
  };
  BUDGET_DATA.incomes.push(item);
  addedIncomes.push(item);
  saveStored();
}

function addExpense(entry) {
  var today = 'Nov 2026';
  var item = {
    id: 'ex-u' + Date.now(),
    date: today,
    desc: entry.desc,
    cat: entry.cat,
    amount: entry.amount
  };
  BUDGET_DATA.expenses.push(item);
  addedExpenses.push(item);
  saveStored();
}

function addDeposit(goalId, amount) {
  for (var i = 0; i < BUDGET_DATA.goals.length; i++) {
    if (BUDGET_DATA.goals[i].id === goalId) {
      BUDGET_DATA.goals[i].saved += amount;
      BUDGET_DATA.goals[i].depositNov += amount;
      addedDeposits.push({ goalId: goalId, amount: amount });
      saveStored();
      return BUDGET_DATA.goals[i];
    }
  }
  return null;
}

function currentRoute() {
  var hash = location.hash || '#/';
  var path = hash.replace(/^#/, '');
  var parts = path.split('?');
  var route = parts[0] || '/';
  var query = {};
  if (parts[1]) {
    var pairs = parts[1].split('&');
    for (var i = 0; i < pairs.length; i++) {
      var kv = pairs[i].split('=');
      if (kv[0]) query[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
    }
  }
  return { route: route, query: query };
}

var ROUTES = {
  '/': viewDashboard,
  '/pemasukan': viewIncome,
  '/pengeluaran': viewExpenses,
  '/anggaran': viewBudget,
  '/tabungan': viewGoals,
  '/laporan': viewReport
};

var NAV = [
  { route: '/', label: 'Ringkasan' },
  { route: '/pemasukan', label: 'Pemasukan' },
  { route: '/pengeluaran', label: 'Pengeluaran' },
  { route: '/anggaran', label: 'Anggaran' },
  { route: '/tabungan', label: 'Target Tabungan' },
  { route: '/laporan', label: 'Laporan' }
];

function renderNav(active) {
  var html = '';
  for (var i = 0; i < NAV.length; i++) {
    var item = NAV[i];
    var cls = item.route === active ? 'nav-link active' : 'nav-link';
    html += '<a class="' + cls + '" href="#' + item.route + '">' + item.label + '</a>';
  }
  return html;
}

function render() {
  var r = currentRoute();
  var view = ROUTES[r.route] || viewDashboard;
  var active = ROUTES[r.route] ? r.route : '/';
  var nav = document.getElementById('nav');
  if (nav) nav.innerHTML = renderNav(active);
  var main = document.getElementById('view');
  if (!main) return;
  var result = view(r.query.kat || '');
  main.innerHTML = result.html;
  if (result.after) result.after();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
loadStored();
render();
