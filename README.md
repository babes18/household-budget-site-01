# AnggaranKita — Dompet Keluarga

[![Bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/babes18/household-budget-site-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/babes18/household-budget-site-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs budget rumah tangga untuk keluarga 4 orang di Jakarta — pemasukan, pengeluaran, anggaran per kategori, target tabungan, dan laporan bulanan, semua dalam satu situs statis yang jalan offline di desktop dan HP.

## Yang bisa dilakukan

- **Ringkasan** — kartu pemasukan / pengeluaran / sisa / tabungan November 2026, chart batang 6 bulan, donut pengeluaran per kategori, dan progress dana darurat.
- **Pemasukan** — daftar sumber penghasilan (gaji, usaha sampingan, bunga) + form tambah pemasukan yang langsung mengubah total.
- **Pengeluaran** — 25 transaksi nyata November 2026 + filter per kategori + form tambah transaksi yang tersimpan.
- **Anggaran** — batas per kategori dengan progress bar, sisa anggaran, dan peringatan kalau hampir habis.
- **Target Tabungan** — Dana Darurat, DP Rumah, dan Liburan Keluarga dengan progress + form tambah setoran.
- **Laporan** — perbandingan November vs Oktober 2026 dan 3 tips hemat spesifik dengan angka rupiah.

Data demo konsisten antar halaman (satu sumber di `app/data.js`): total di dashboard sama dengan jumlah transaksi di halaman Pengeluaran. Data yang ditambahkan pengguna tersimpan di browser sendiri (localStorage, dengan fallback memori).

## Menjalankan

```sh
node serve.ts
```

Lalu buka http://localhost:8080 — situs statis HTML/CSS/JS vanilla, tanpa build step, tanpa framework, tanpa request network.

## Struktur

- `app/index.html` — kerangka halaman + navigasi
- `app/data.js` — semua data demo + fungsi hitung (total, per kategori, format Rupiah)
- `app/charts.js` — chart canvas vanilla (donut + batang)
- `app/views.js` — render tiap halaman (hash routes)
- `app/main.js` — router + state + penyimpanan lokal
- `app/style.css` — tampilan (hijau daun + krem, responsif)
- `main.ts` — program penyerahan entry (menyalin `app/` + `screenshots/`, menulis `dossier.json`)
- `vendor/makefun-frontend.ts` — library make.fun dari kit, tanpa diubah

Dibuat untuk bounty make.fun [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457).
