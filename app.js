// 1. Katalog layanan utama beserta tarif dasar per satuan
const LAYANAN_CEPAT = [
  { id: "fc-hp", nama: "Fotokopi H/P (1 Sisi)", harga: 300, satuan: "lembar" },
  { id: "fc-bb", nama: "Fotokopi Bolak-Balik", harga: 500, satuan: "lembar" },
  { id: "print-hp", nama: "Print Hitam Putih", harga: 500, satuan: "lembar" },
  { id: "print-warna", nama: "Print Warna", harga: 1500, satuan: "lembar" },
  { id: "print-full", nama: "Print Full Warna", harga: 3000, satuan: "lembar" },
  { id: "jilid-lakban", nama: "Jilid Lakban", harga: 5000, satuan: "jilid" },
  { id: "jilid-spiral", nama: "Jilid Spiral", harga: 15000, satuan: "jilid" },
  { id: "laminating", nama: "Laminating", harga: 4000, satuan: "lembar" },
];

// 2. State daftar item pada transaksi yang sedang berjalan
let daftarNota = [];

// 3. Referensi elemen HTML utama
const wadahTombolCepat = document.getElementById("daftar-tombol-cepat");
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

// Menampilkan tombol katalog layanan cepat ke layar
function renderTombolCepat() {
  wadahTombolCepat.innerHTML = "";

  for (const layanan of LAYANAN_CEPAT) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "btn-layanan";

    const teksNama = document.createElement("span");
    teksNama.className = "nama";
    teksNama.textContent = layanan.nama;

    const teksHarga = document.createElement("span");
    teksHarga.className = "harga";
    teksHarga.textContent = formatRupiah(layanan.harga) + " / " + layanan.satuan;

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
