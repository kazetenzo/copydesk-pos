// 1. Daftar harga layanan utama (angka perkiraan awal, bebas diubah kapan saja)
const LAYANAN_CEPAT = [
  { id: "fc-hp", nama: "Fotokopi H/P (1 sisi)", harga: 300 },
  { id: "fc-bb", nama: "Fotokopi Bolak-Balik", harga: 500 },
  { id: "print-hp", nama: "Print Hitam Putih", harga: 500 },
  { id: "print-warna", nama: "Print Warna", harga: 1500 },
  { id: "print-full", nama: "Print Full Warna", harga: 3000 },
  { id: "jilid-lakban", nama: "Jilid Lakban", harga: 5000 },
  { id: "jilid-spiral", nama: "Jilid Spiral", harga: 15000 },
  { id: "laminating", nama: "Laminating", harga: 4000 },
];

// 2. Penyimpanan sementara daftar belanja di nota saat ini
let daftarNota = [];

// 3. Mengambil elemen penting dari HTML supaya bisa diatur oleh JavaScript
const wadahTombolCepat = document.getElementById("daftar-tombol-cepat");
const formManual = document.getElementById("form-manual");
const inputNama = document.getElementById("input-nama");
const inputHarga = document.getElementById("input-harga");
const inputJumlah = document.getElementById("input-jumlah");
const pesanError = document.getElementById("pesan-error");

const daftarNotaEl = document.getElementById("daftar-nota");
const notaKosongEl = document.getElementById("nota-kosong");
const totalBayarEl = document.getElementById("total-bayar");
const inputUangBayar = document.getElementById("input-uang-bayar");
const infoKembalianEl = document.getElementById("info-kembalian");
const btnReset = document.getElementById("btn-reset");
const tombolPecahanList = document.querySelectorAll(".btn-pecahan");

// Helper untuk mengubah angka biasa (misal 15000) menjadi "Rp 15.000"
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

// Menghitung total tagihan seluruh item di nota
function hitungTotalNota() {
  let total = 0;
  for (const item of daftarNota) {
    total += item.harga * item.jumlah;
  }
  return total;
}

// Menampilkan 8 tombol layanan cepat ke layar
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
    teksHarga.textContent = formatRupiah(layanan.harga);

    tombol.appendChild(teksNama);
    tombol.appendChild(teksHarga);

    tombol.addEventListener("click", function () {
      tambahKeNota(layanan, 1);
    });

    wadahTombolCepat.appendChild(tombol);
  }
}

// Menambah item ke nota (jika barang & harganya sudah ada, cukup tambah jumlahnya)
function tambahKeNota(itemBaru, jumlahTambah) {
  const indeksAda = daftarNota.findIndex(
    (item) => item.nama === itemBaru.nama && item.harga === itemBaru.harga
  );

  if (indeksAda !== -1) {
    daftarNota[indeksAda].jumlah += jumlahTambah;
  } else {
    daftarNota.push({
      nama: itemBaru.nama,
      harga: itemBaru.harga,
      jumlah: jumlahTambah,
    });
  }

  renderNota();
}

// Menggambar ulang isi nota di sebelah kanan
function renderNota() {
  daftarNotaEl.innerHTML = "";

  if (daftarNota.length === 0) {
    notaKosongEl.hidden = false;
  } else {
    notaKosongEl.hidden = true;
  }

  daftarNota.forEach(function (item, index) {
    const baris = document.createElement("li");
    baris.className = "item-nota";

    // Bagian atas baris: nama barang + tombol hapus
    const bagianAtas = document.createElement("div");
    bagianAtas.className = "item-nota-atas";

    const infoKiri = document.createElement("div");
    const namaEl = document.createElement("div");
    namaEl.className = "item-nota-nama";
    namaEl.textContent = item.nama;

    const satuanEl = document.createElement("div");
    satuanEl.className = "item-nota-satuan";
    satuanEl.textContent = formatRupiah(item.harga) + " / satuan";

    infoKiri.appendChild(namaEl);
    infoKiri.appendChild(satuanEl);

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.className = "btn-hapus";
    btnHapus.title = "Hapus item";
    btnHapus.textContent = "×";
    btnHapus.addEventListener("click", function () {
      daftarNota.splice(index, 1);
      renderNota();
    });

    bagianAtas.appendChild(infoKiri);
    bagianAtas.appendChild(btnHapus);

    // Bagian bawah baris: tombol -, kotak ketik jumlah, tombol +, dan subtotal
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

    // Saat angka diketik langsung (misal 120 lembar), ubah subtotal tanpa mengganggu ketikan
    inputQty.addEventListener("input", function () {
      const angka = parseInt(inputQty.value, 10);
      if (!Number.isNaN(angka) && angka >= 1) {
        item.jumlah = angka;
        subtotalEl.textContent = formatRupiah(item.harga * item.jumlah);
        updateRingkasanPembayaran();
      }
    });

    // Jika kotak dikosongkan lalu ditinggal, kembalikan minimal ke 1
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

// Memperbarui angka Total Bayar dan status Kembalian
function updateRingkasanPembayaran() {
  const total = hitungTotalNota();
  totalBayarEl.textContent = formatRupiah(total);

  if (total === 0) {
    infoKembalianEl.className = "info-kembalian netral";
    infoKembalianEl.textContent = "Belum ada item di nota.";
    return;
  }

  const teksUang = inputUangBayar.value.trim();
  if (teksUang === "") {
    infoKembalianEl.className = "info-kembalian netral";
    infoKembalianEl.textContent = "Masukkan uang diterima untuk hitung kembalian.";
    return;
  }

  const uangBayar = Number(teksUang);
  if (Number.isNaN(uangBayar) || uangBayar < 0) {
    infoKembalianEl.className = "info-kembalian kurang";
    infoKembalianEl.textContent = "Nominal uang tidak valid.";
    return;
  }

  const selisih = uangBayar - total;
  if (selisih >= 0) {
    infoKembalianEl.className = "info-kembalian cukup";
    infoKembalianEl.textContent = "Kembalian: " + formatRupiah(selisih);
  } else {
    infoKembalianEl.className = "info-kembalian kurang";
    infoKembalianEl.textContent = "Uang masih kurang: " + formatRupiah(Math.abs(selisih));
  }
}

// Menangani form "Tambah Item Manual / ATK"
formManual.addEventListener("submit", function (event) {
  event.preventDefault(); // Mencegah halaman reload saat form dikirim

  const nama = inputNama.value.trim() || "Item ATK / Lainnya";
  const harga = Number(inputHarga.value);
  const jumlah = parseInt(inputJumlah.value, 10);

  if (Number.isNaN(harga) || harga <= 0 || Number.isNaN(jumlah) || jumlah < 1) {
    pesanError.textContent = "Pastikan harga lebih dari 0 dan jumlah minimal 1.";
    pesanError.hidden = false;
    return;
  }

  pesanError.hidden = true;
  tambahKeNota({ nama: nama, harga: harga }, jumlah);

  inputNama.value = "";
  inputHarga.value = "";
  inputJumlah.value = "1";
  inputNama.focus();
});

// Menghitung kembalian otomatis tiap kali nominal uang diketik
inputUangBayar.addEventListener("input", updateRingkasanPembayaran);

// Tombol pecahan uang cepat (Uang Pas, 10rb, 20rb, 50rb, 100rb)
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

// Tombol "Transaksi Baru" untuk membersihkan nota
btnReset.addEventListener("click", function () {
  daftarNota = [];
  inputUangBayar.value = "";
  pesanError.hidden = true;
  renderNota();
});

// Jalankan pertama kali saat halaman dibuka
renderTombolCepat();
renderNota();
