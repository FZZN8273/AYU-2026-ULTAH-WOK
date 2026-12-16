/**
 * document.js (Versi Terbaru)
 * Penyimpanan & Integrasi Jawaban Migi Ayu Lestari
 */

const STORAGE_KEY_AYU = "migi_ayu_lestari_birthday_doc_v2";

// Struktur data awal sebelum diisi oleh Ayu
const initialDocumentData = {
  namaLengkap: "Migi Ayu Lestari",
  tebakanTanggalLahir: "16 Desember 2008 (keknya)",
  tahunLahirAsli: "Belum dikonfirmasi",
  opsiHadiahBuku: "Belum dipilih",
  catatanJudulBuku: "-",
  pesanTerakhir: "Belum diisi",
  statusBukaStickerTopOfTheYear: false,
  waktuSubmit: null
};

// Muat data tersimpan dari browser jika sudah pernah diisi
function loadDocumentData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_AYU);
    if (saved) {
      return { ...initialDocumentData, ...JSON.parse(saved) };
    }
  } catch (err) {
    console.warn("Gagal membaca localStorage:", err);
  }
  return { ...initialDocumentData };
}

// Variabel global utama yang bisa kamu cek kapan saja
window.ayuDocumentData = loadDocumentData();

/**
 * Mencatat saat Ayu membuka slide stiker "Selamat ulang tahun ibuku"
 */
window.tandaiStickerDibuka = function () {
  window.ayuDocumentData.statusBukaStickerTopOfTheYear = true;
  try {
    localStorage.setItem(STORAGE_KEY_AYU, JSON.stringify(window.ayuDocumentData));
  } catch (err) {}
};

/**
 * Fungsi integrasi untuk menyimpan jawaban form dari index.html ke document.js
 */
window.simpanKeDocumentJS = function (dataBaru) {
  window.ayuDocumentData = {
    ...window.ayuDocumentData,
    ...dataBaru,
    waktuSubmit: new Date().toLocaleString("id-ID", {
      dateStyle: "full",
      timeStyle: "short"
    })
  };

  try {
    localStorage.setItem(STORAGE_KEY_AYU, JSON.stringify(window.ayuDocumentData));
  } catch (err) {
    console.warn("Gagal menyimpan ke localStorage:", err);
  }

  // Tampilkan otomatis di Console browser (F12 -> Console)
  console.log("=== DATA TERBARU DOCUMENT.JS (MIGI AYU LESTARI) ===");
  console.table(window.ayuDocumentData);

  return window.ayuDocumentData;
};

/**
 * Fungsi cek cepat lewat Console browser: ketik cekDocumentJS()
 */
window.cekDocumentJS = function () {
  console.log("Isi document.js terbaru:", window.ayuDocumentData);
  return window.ayuDocumentData;
};

/**
 * Unduh file document.js baru yang sudah berisi jawaban asli Ayu
 */
window.downloadUpdatedDocumentJS = function () {
  const fileContent = `// Data Jawaban Migi Ayu Lestari (Terintegrasi Otomatis)
const ayuDocumentData = ${JSON.stringify(window.ayuDocumentData, null, 2)};

console.log("Data Migi Ayu Lestari:", ayuDocumentData);
`;

  const blob = new Blob([fileContent], { type: "application/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "document.js";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
