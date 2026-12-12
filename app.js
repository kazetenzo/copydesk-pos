// 1. Katalog lengkap layanan fotokopi, percetakan, jilid, scan, & ATK (tarif dasar contoh)
const LABEL_KATEGORI = {
  cetak: "Fotokopi & Print",
  finishing: "Jilid & Scan",
  atk: "ATK",
};

const LAYANAN_CEPAT = [
  // Kategori: Fotokopi & Print
  { id: "fc-hp", nama: "Fotokopi H/P A4/F4 (1 Sisi)", harga: 300, satuan: "lembar", kategori: "cetak" },
  { id: "fc-bb", nama: "Fotokopi H/P Bolak-Balik", harga: 500, satuan: "lembar", kategori: "cetak" },
  { id: "fc-warna", nama: "Fotokopi Warna", harga: 1500, satuan: "lembar", kategori: "cetak" },
  { id: "fc-ktp", nama: "Fotokopi KTP / KK", harga: 1000, satuan: "lembar", kategori: "cetak" },
  { id: "print-hp", nama: "Print Hitam Putih A4/F4", harga: 500, satuan: "lembar", kategori: "cetak" },
  { id: "print-warna", nama: "Print Warna (Teks/Grafik)", harga: 1500, satuan: "lembar", kategori: "cetak" },
  { id: "print-full", nama: "Print Full Warna / Foto", harga: 3500, satuan: "lembar", kategori: "cetak" },
  { id: "print-tebal", nama: "Print Kertas Tebal / Art Paper", harga: 5000, satuan: "lembar", kategori: "cetak" },
  { id: "cetak-a3-hp", nama: "Cetak A3 Hitam Putih", harga: 3000, satuan: "lembar", kategori: "cetak" },
  { id: "cetak-a3-warna", nama: "Cetak A3 Warna", harga: 7000, satuan: "lembar", kategori: "cetak" },

  // Kategori: Jilid, Laminating & Scan
  { id: "jilid-lakban-tipis", nama: "Jilid Lakban Tipis", harga: 4000, satuan: "jilid", kategori: "finishing" },
  { id: "jilid-lakban-tebal", nama: "Jilid Lakban Tebal", harga: 6000, satuan: "jilid", kategori: "finishing" },
  { id: "jilid-spiral-plastik", nama: "Jilid Spiral Plastik", harga: 12000, satuan: "jilid", kategori: "finishing" },
  { id: "jilid-spiral-kawat", nama: "Jilid Spiral Kawat", harga: 18000, satuan: "jilid", kategori: "finishing" },
  { id: "jilid-softcover", nama: "Jilid Softcover", harga: 20000, satuan: "jilid", kategori: "finishing" },
  { id: "jilid-hardcover", nama: "Jilid Hardcover Skripsi", harga: 40000, satuan: "jilid", kategori: "finishing" },
  { id: "laminating-a4", nama: "Laminating A4 / F4", harga: 4000, satuan: "lembar", kategori: "finishing" },
  { id: "laminating-ktp", nama: "Laminating KTP / Kartu", harga: 3000, satuan: "pcs", kategori: "finishing" },
  { id: "scan-dokumen", nama: "Scan Dokumen (PDF/JPG)", harga: 2000, satuan: "lembar", kategori: "finishing" },

  // Kategori: ATK & Perlengkapan
  { id: "atk-map-kancing", nama: "Map Plastik Kancing", harga: 4000, satuan: "pcs", kategori: "atk" },
  { id: "atk-map-snelhecter", nama: "Map Snelhecter", harga: 3500, satuan: "pcs", kategori: "atk" },
  { id: "atk-map-kertas", nama: "Map Kertas Biasa", harga: 1500, satuan: "pcs", kategori: "atk" },
  { id: "atk-pulpen", nama: "Pulpen Standar", harga: 3000, satuan: "pcs", kategori: "atk" },
  { id: "atk-amplop", nama: "Amplop Putih / Coklat", harga: 1500, satuan: "pcs", kategori: "atk" },
  { id: "atk-materai", nama: "Materai 10.000", harga: 12000, satuan: "pcs", kategori: "atk" },
  { id: "atk-lakban", nama: "Lakban Bening / Hitam", harga: 12000, satuan: "pcs", kategori: "atk" },
  { id: "atk-kertas-eceran", nama: "Kertas HVS A4/F4 Eceran", harga: 500, satuan: "lembar", kategori: "atk" },
  { id: "atk-isi-staples", nama: "Isi Staples / Paper Clip", harga: 4000, satuan: "kotak", kategori: "atk" },
];

// 2. State transaksi & filter katalog
let daftarNota = [];
let kategoriAktif = "semua";
let kataKunciCari = "";

// 3. Referensi elemen HTML utama
const wadahTombolCepat = document.getElementById("daftar-tombol-cepat");
const inputCari = document.getElementById("input-cari");
const btnHapusCari = document.getElementById("btn-hapus-cari");
const tombolKategoriList = document.querySelectorAll(".tab-kategori");
const infoJumlahKatalog = document.getElementById("info-jumlah-katalog");
const katalogKosongEl = document.getElementById("katalog-kosong");

const formManual = document.getElementById("form-manual");
const inputNama = document.getElementById("input-nama");
const inputHarga = document.getElementById("input-harga");
const inputJumlah = document.getElementById("input-jumlah");
const pesanError = document.getElementById("pesan-error");

const daftarNotaEl = document.getElementById("daftar-nota");
const notaKosongEl = document.getElementById("nota-kosong");
const jumlahItemBadgeEl = document.getElementById("jumlah-item-badge");
const totalBayarEl = document.getElementById("total-bayar");
const inputUangBayar = document.getElementById("input-uang-bayar");
const infoKembalianEl = document.getElementById("info-kembalian");
const btnReset = document.getElementById("btn-reset");
const tombolPecahanList = document.querySelectorAll(".btn-pecahan");

// Mengubah angka numerik menjadi format mata uang Rupiah (misal: Rp 15.000)
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

// Menghitung total tagihan seluruh item pada transaksi aktif
function hitungTotalNota() {
  let total = 0;
  for (const item of daftarNota) {
    total += item.harga * item.jumlah;
  }
  return total;
}

// Menyaring daftar katalog berdasarkan kategori aktif dan kata kunci pencarian
function ambilKatalogTersaring() {
  const kataKunci = kataKunciCari.trim().toLowerCase();

  return LAYANAN_CEPAT.filter(function (produk) {
    const cocokKategori =
      kategoriAktif === "semua" || produk.kategori === kategoriAktif;
    const labelKat = (LABEL_KATEGORI[produk.kategori] || "").toLowerCase();
    const cocokCari =
      kataKunci === "" ||
      produk.nama.toLowerCase().includes(kataKunci) ||
      labelKat.includes(kataKunci);

    return cocokKategori && cocokCari;
  });
}

// Menampilkan tombol katalog yang sudah disaring ke layar
function renderTombolCepat() {
  const produkTersaring = ambilKatalogTersaring();
  wadahTombolCepat.innerHTML = "";

  if (kataKunciCari.trim() !== "") {
    infoJumlahKatalog.textContent =
      "Menampilkan " + produkTersaring.length + ' hasil untuk "' + kataKunciCari.trim() + '"';
  } else {
    infoJumlahKatalog.textContent =
      "Menampilkan " + produkTersaring.length + " dari " + LAYANAN_CEPAT.length + " produk";
  }

  katalogKosongEl.hidden = produkTersaring.length > 0;

  for (const layanan of produkTersaring) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "btn-layanan";

    const tagKategori = document.createElement("span");
    tagKategori.className = "tag-kategori";
    tagKategori.textContent = LABEL_KATEGORI[layanan.kategori] || "Layanan";

    const teksNama = document.createElement("span");
    teksNama.className = "nama";
    teksNama.textContent = layanan.nama;

    const teksHarga = document.createElement("span");
    teksHarga.className = "harga";
    teksHarga.textContent = formatRupiah(layanan.harga) + " / " + layanan.satuan;

    tombol.appendChild(tagKategori);
    tombol.appendChild(teksNama);
    tombol.appendChild(teksHarga);

    tombol.addEventListener("click", function () {
      tambahKeNota(layanan, 1);
    });

    wadahTombolCepat.appendChild(tombol);
  }
}

// Menambahkan item ke transaksi (jika item & harga identik sudah ada, kuantitas ditambahkan)
function tambahKeNota(itemBaru, jumlahTambah) {
  const satuan = itemBaru.satuan || "item";
  const indeksAda = daftarNota.findIndex(
    (item) =>
      item.nama === itemBaru.nama &&
      item.harga === itemBaru.harga &&
      item.satuan === satuan
  );

  if (indeksAda !== -1) {
    daftarNota[indeksAda].jumlah += jumlahTambah;
  } else {
    daftarNota.push({
      nama: itemBaru.nama,
      harga: itemBaru.harga,
      satuan: satuan,
      jumlah: jumlahTambah,
    });
  }

  renderNota();
}

// Merender ulang rincian transaksi pada panel kanan
function renderNota() {
  daftarNotaEl.innerHTML = "";
  jumlahItemBadgeEl.textContent = daftarNota.length + " item";

  notaKosongEl.hidden = daftarNota.length > 0;

  daftarNota.forEach(function (item, index) {
    const baris = document.createElement("li");
    baris.className = "item-nota";

    // Baris atas: nama produk, tarif satuan, dan tombol hapus
    const bagianAtas = document.createElement("div");
    bagianAtas.className = "item-nota-atas";

    const infoKiri = document.createElement("div");
    const namaEl = document.createElement("div");
    namaEl.className = "item-nota-nama";
    namaEl.textContent = item.nama;

    const satuanEl = document.createElement("div");
    satuanEl.className = "item-nota-satuan";
    satuanEl.textContent = formatRupiah(item.harga) + " / " + item.satuan;

    infoKiri.appendChild(namaEl);
    infoKiri.appendChild(satuanEl);

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.className = "btn-hapus";
    btnHapus.title = "Hapus item";
    btnHapus.setAttribute("aria-label", "Hapus " + item.nama);
    btnHapus.textContent = "×";
    btnHapus.addEventListener("click", function () {
      daftarNota.splice(index, 1);
      renderNota();
    });

    bagianAtas.appendChild(infoKiri);
    bagianAtas.appendChild(btnHapus);

    // Baris bawah: kontrol kuantitas dan subtotal baris
    const bagianBawah = document.createElement("div");
    bagianBawah.className = "item-nota-bawah";

    const kontrolJumlah = document.createElement("div");
    kontrolJumlah.className = "kontrol-jumlah";

    const btnKurang = document.createElement("button");
    btnKurang.type = "button";
    btnKurang.className = "btn-qty";
    btnKurang.textContent = "-";

    const inputQty = document.createElement("input");
    inputQty.type = "number";
    inputQty.className = "input-qty";
    inputQty.min = "1";
    inputQty.value = String(item.jumlah);

    const btnTambah = document.createElement("button");
    btnTambah.type = "button";
    btnTambah.className = "btn-qty";
    btnTambah.textContent = "+";

    const subtotalEl = document.createElement("div");
    subtotalEl.className = "item-subtotal";
    subtotalEl.textContent = formatRupiah(item.harga * item.jumlah);

    btnKurang.addEventListener("click", function () {
      if (item.jumlah > 1) {
        item.jumlah -= 1;
        renderNota();
      } else {
        daftarNota.splice(index, 1);
        renderNota();
      }
    });

    btnTambah.addEventListener("click", function () {
      item.jumlah += 1;
      renderNota();
    });

    // Memperbarui subtotal langsung saat kuantitas diketik tanpa memutus fokus input
    inputQty.addEventListener("input", function () {
      const angka = parseInt(inputQty.value, 10);
      if (!Number.isNaN(angka) && angka >= 1) {
        item.jumlah = angka;
        subtotalEl.textContent = formatRupiah(item.harga * item.jumlah);
        updateRingkasanPembayaran();
      }
    });

    // Menjaga kuantitas minimal 1 apabila input ditinggalkan dalam keadaan kosong/tidak valid
    inputQty.addEventListener("blur", function () {
      const angka = parseInt(inputQty.value, 10);
      if (Number.isNaN(angka) || angka < 1) {
        item.jumlah = 1;
        inputQty.value = "1";
        subtotalEl.textContent = formatRupiah(item.harga);
        updateRingkasanPembayaran();
      }
    });

    kontrolJumlah.appendChild(btnKurang);
    kontrolJumlah.appendChild(inputQty);
    kontrolJumlah.appendChild(btnTambah);

    bagianBawah.appendChild(kontrolJumlah);
    bagianBawah.appendChild(subtotalEl);

    baris.appendChild(bagianAtas);
    baris.appendChild(bagianBawah);
    daftarNotaEl.appendChild(baris);
  });

  updateRingkasanPembayaran();
}

// Memperbarui total tagihan dan status kembalian pembayaran
function updateRingkasanPembayaran() {
  const total = hitungTotalNota();
  totalBayarEl.textContent = formatRupiah(total);

  if (total === 0) {
    infoKembalianEl.className = "info-kembalian netral";
    infoKembalianEl.textContent = "Tambahkan layanan atau item untuk memulai perhitungan.";
    return;
  }

  const teksUang = inputUangBayar.value.trim();
  if (teksUang === "") {
    infoKembalianEl.className = "info-kembalian netral";
    infoKembalianEl.textContent = "Masukkan nominal pembayaran untuk menghitung kembalian.";
    return;
  }

  const uangBayar = Number(teksUang);
  if (Number.isNaN(uangBayar) || uangBayar < 0) {
    infoKembalianEl.className = "info-kembalian kurang";
    infoKembalianEl.textContent = "Nominal pembayaran tidak valid.";
    return;
  }

  const selisih = uangBayar - total;
  if (selisih >= 0) {
    infoKembalianEl.className = "info-kembalian cukup";
    infoKembalianEl.textContent = "Kembalian: " + formatRupiah(selisih);
  } else {
    infoKembalianEl.className = "info-kembalian kurang";
    infoKembalianEl.textContent = "Kekurangan Bayar: " + formatRupiah(Math.abs(selisih));
  }
}

// Pencarian produk secara real-time saat mengetik
inputCari.addEventListener("input", function () {
  kataKunciCari = inputCari.value;
  btnHapusCari.hidden = kataKunciCari.trim() === "";
  renderTombolCepat();
});

// Tombol hapus cepat di kotak pencarian
btnHapusCari.addEventListener("click", function () {
  kataKunciCari = "";
  inputCari.value = "";
  btnHapusCari.hidden = true;
  inputCari.focus();
  renderTombolCepat();
});

// Filter tab kategori
tombolKategoriList.forEach(function (tab) {
  tab.addEventListener("click", function () {
    tombolKategoriList.forEach(function (t) {
      t.classList.remove("aktif");
    });
    tab.classList.add("aktif");
    kategoriAktif = tab.dataset.kategori;
    renderTombolCepat();
  });
});

// Menangani penambahan item manual / produk ATK
formManual.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = inputNama.value.trim() || "Produk ATK / Lainnya";
  const harga = Number(inputHarga.value);
  const jumlah = parseInt(inputJumlah.value, 10);

  if (Number.isNaN(harga) || harga <= 0 || Number.isNaN(jumlah) || jumlah < 1) {
    pesanError.textContent = "Pastikan harga satuan lebih dari 0 dan kuantitas minimal 1.";
    pesanError.hidden = false;
    return;
  }

  pesanError.hidden = true;
  tambahKeNota({ nama: nama, harga: harga, satuan: "item" }, jumlah);

  inputNama.value = "";
  inputHarga.value = "";
  inputJumlah.value = "1";
  inputNama.focus();
});

// Menghitung kembalian secara real-time saat nominal uang diterima diubah
inputUangBayar.addEventListener("input", updateRingkasanPembayaran);

// Mengisi nominal pembayaran cepat lewat tombol pecahan uang
tombolPecahanList.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    const nominal = tombol.dataset.nominal;
    if (nominal === "pas") {
      inputUangBayar.value = String(hitungTotalNota());
    } else {
      inputUangBayar.value = nominal;
    }
    updateRingkasanPembayaran();
  });
});

// Mengosongkan transaksi untuk memulai layanan pelanggan baru
btnReset.addEventListener("click", function () {
  daftarNota = [];
  inputUangBayar.value = "";
  pesanError.hidden = true;
  renderNota();
});

// Inisialisasi tampilan awal
renderTombolCepat();
renderNota();
