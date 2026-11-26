// data.js — satu-satunya sumber data demo AnggaranKita.
// Semua angka konsisten: total di dashboard dihitung dari daftar di bawah ini,
// jadi pemasukan, pengeluaran, anggaran, tabungan, dan laporan selalu cocok.
// Keluarga: Santoso, 4 orang, Jakarta. Bulan berjalan: November 2026.

var BUDGET_DATA = {
  family: {
    name: 'Keluarga Santoso',
    members: 4,
    city: 'Jakarta',
    month: 'November 2026',
    monthShort: 'Nov 2026',
    prevMonth: 'Oktober 2026',
    prevMonthShort: 'Okt 2026'
  },

  // Pemasukan November 2026
  incomes: [
    { id: 'in1', source: 'Gaji Ayah — Andi (karyawan swasta)', note: 'Gajian tanggal 25', amount: 12500000 },
    { id: 'in2', source: 'Gaji Ibu — Sari (admin paruh waktu)', note: 'Gajian tanggal 28', amount: 4200000 },
    { id: 'in3', source: 'Usaha sampingan — jualan online', note: 'Keuntungan bersih November', amount: 2750000 },
    { id: 'in4', source: 'Bunga tabungan', note: 'Bunga rekening tabungan', amount: 85000 }
  ],

  // Kategori + batas anggaran bulanan
  categories: [
    { id: 'dapur', name: 'Belanja Dapur', budget: 3500000, color: '#2e7d5b', icon: '🥬' },
    { id: 'listrik', name: 'Listrik & Air', budget: 900000, color: '#c98a1b', icon: '💡' },
    { id: 'transport', name: 'Transport', budget: 1200000, color: '#2f6fb2', icon: '🛵' },
    { id: 'pendidikan', name: 'Pendidikan', budget: 2000000, color: '#7a4fa3', icon: '🎒' },
    { id: 'kesehatan', name: 'Kesehatan', budget: 600000, color: '#c0392b', icon: '💊' },
    { id: 'hiburan', name: 'Hiburan', budget: 800000, color: '#d35400', icon: '🎬' },
    { id: 'cicilan', name: 'Cicilan', budget: 4500000, color: '#546e7a', icon: '🏠' }
  ],

  // 25 transaksi pengeluaran November 2026 (nyata, tanggal + keterangan)
  expenses: [
    { id: 'ex01', date: '01 Nov', desc: 'Bensin motor — Pertalite', cat: 'transport', amount: 120000 },
    { id: 'ex02', date: '02 Nov', desc: 'Cicilan KPR — Bank BTN', cat: 'cicilan', amount: 3500000 },
    { id: 'ex03', date: '02 Nov', desc: 'Cicilan motor — Honda Beat', cat: 'cicilan', amount: 650000 },
    { id: 'ex04', date: '02 Nov', desc: 'Pasar Minggu — sayur & buah', cat: 'dapur', amount: 385000 },
    { id: 'ex05', date: '03 Nov', desc: 'Token listrik PLN 300 kWh', cat: 'listrik', amount: 300000 },
    { id: 'ex06', date: '04 Nov', desc: 'Supermarket — beras 25 kg', cat: 'dapur', amount: 325000 },
    { id: 'ex07', date: '05 Nov', desc: 'SPP anak 1 — SD Harapan', cat: 'pendidikan', amount: 650000 },
    { id: 'ex08', date: '05 Nov', desc: 'SPP anak 2 — SMP Harapan', cat: 'pendidikan', amount: 750000 },
    { id: 'ex09', date: '06 Nov', desc: 'Bensin mobil — Pertamax', cat: 'transport', amount: 350000 },
    { id: 'ex10', date: '07 Nov', desc: 'Pasar — daging & ayam', cat: 'dapur', amount: 420000 },
    { id: 'ex11', date: '08 Nov', desc: 'Apotek — vitamin & obat', cat: 'kesehatan', amount: 145000 },
    { id: 'ex12', date: '09 Nov', desc: 'Buku & alat tulis anak', cat: 'pendidikan', amount: 185000 },
    { id: 'ex13', date: '10 Nov', desc: 'Tagihan air PAM', cat: 'listrik', amount: 145000 },
    { id: 'ex14', date: '11 Nov', desc: 'Supermarket — kebutuhan bulanan', cat: 'dapur', amount: 512000 },
    { id: 'ex15', date: '12 Nov', desc: 'Nonton bioskop sekeluarga', cat: 'hiburan', amount: 240000 },
    { id: 'ex16', date: '13 Nov', desc: 'Tol + parkir mobil', cat: 'transport', amount: 185000 },
    { id: 'ex17', date: '14 Nov', desc: 'Dokter gigi anak', cat: 'kesehatan', amount: 250000 },
    { id: 'ex18', date: '15 Nov', desc: 'Pasar — sayur & lauk', cat: 'dapur', amount: 298000 },
    { id: 'ex19', date: '16 Nov', desc: 'Les matematika anak 2', cat: 'pendidikan', amount: 300000 },
    { id: 'ex20', date: '18 Nov', desc: 'Token listrik PLN 250 kWh', cat: 'listrik', amount: 250000 },
    { id: 'ex21', date: '19 Nov', desc: 'Supermarket — susu & telur', cat: 'dapur', amount: 265000 },
    { id: 'ex22', date: '20 Nov', desc: 'Langganan streaming film', cat: 'hiburan', amount: 54000 },
    { id: 'ex23', date: '21 Nov', desc: 'Bensin motor — Pertalite', cat: 'transport', amount: 120000 },
    { id: 'ex24', date: '22 Nov', desc: 'Iuran BPJS Kesehatan keluarga', cat: 'kesehatan', amount: 105000 },
    { id: 'ex25', date: '24 Nov', desc: 'Pasar — sayur & buah', cat: 'dapur', amount: 310000 }
  ],

  // Target tabungan (terkumpul sudah termasuk setoran November)
  goals: [
    { id: 'g1', name: 'Dana Darurat', desc: '6x pengeluaran bulanan — jaga-jaga kalau ada yang sakit atau kehilangan penghasilan.', target: 30000000, saved: 18450000, depositNov: 1500000, color: '#2e7d5b' },
    { id: 'g2', name: 'DP Rumah', desc: 'Uang muka rumah sendiri — target lunas terkumpul akhir 2027.', target: 50000000, saved: 21750000, depositNov: 1000000, color: '#2f6fb2' },
    { id: 'g3', name: 'Liburan Keluarga', desc: 'Liburan ke Yogyakarta sekeluarga saat libur sekolah Desember.', target: 6000000, saved: 4200000, depositNov: 500000, color: '#c98a1b' }
  ],

  // Perbandingan 6 bulan terakhir (pemasukan vs pengeluaran)
  monthly: [
    { month: 'Jun', income: 18900000, expense: 11250000 },
    { month: 'Jul', income: 19100000, expense: 12400000 },
    { month: 'Agu', income: 19250000, expense: 10950000 },
    { month: 'Sep', income: 19400000, expense: 11800000 },
    { month: 'Okt', income: 19480000, expense: 11960000 },
    { month: 'Nov', income: 19535000, expense: 10814000 }
  ],

  // Laporan: perbandingan vs Oktober 2026
  prevMonthTotals: { income: 19480000, expense: 11960000 },

  tips: [
    {
      title: 'Belanja dapur seminggu sekali di pasar',
      body: 'Belanja mingguan di Pasar Minggu lebih murah sekitar Rp 210.000 per bulan dibanding belanja harian di minimarket. Buat daftar belanja sebelum berangkat supaya tidak beli yang tidak perlu.'
    },
    {
      title: 'Matikan AC 1 jam lebih awal tiap malam',
      body: 'AC kamar dimatikan pukul 04.00, bukan 05.00. Token listrik bulan ini sudah Rp 550.000; kebiasaan ini memangkas sekitar Rp 95.000 per bulan tanpa terasa.'
    },
    {
      title: 'Naik motor untuk jarak di bawah 5 km',
      body: 'Antar-jemput anak dan belanja dekat rumah pakai motor, bukan mobil. Bensin mobil bulan ini Rp 350.000 sekali isi; ganti 4 trip pendek menghemat sekitar Rp 180.000 per bulan.'
    }
  ]
};

// ---- Hitung-hitungan turunan (dipakai semua halaman) ----
function sumAmounts(list) {
  var total = 0;
  for (var i = 0; i < list.length; i++) total += list[i].amount;
  return total;
}

function totalIncome() { return sumAmounts(BUDGET_DATA.incomes); }

function totalExpense() { return sumAmounts(BUDGET_DATA.expenses); }

function totalSavedThisMonth() {
  var total = 0;
  for (var i = 0; i < BUDGET_DATA.goals.length; i++) total += BUDGET_DATA.goals[i].depositNov;
  return total;
}

function spentByCategory(catId) {
  var total = 0;
  for (var i = 0; i < BUDGET_DATA.expenses.length; i++) {
    if (BUDGET_DATA.expenses[i].cat === catId) total += BUDGET_DATA.expenses[i].amount;
  }
  return total;
}

function categoryById(catId) {
  for (var i = 0; i < BUDGET_DATA.categories.length; i++) {
    if (BUDGET_DATA.categories[i].id === catId) return BUDGET_DATA.categories[i];
  }
  return null;
}

function formatRupiah(n) {
  return 'Rp ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function formatShort(n) {
  if (n >= 1000000) {
    var jt = n / 1000000;
    return 'Rp ' + (Math.round(jt * 10) / 10).toString().replace('.', ',') + ' jt';
  }
  return formatRupiah(n);
}

function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
