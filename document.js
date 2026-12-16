/**
 * document.js (Full Version - Terintegrasi dengan Prank Balon 16 & Form Ayu)
 */

const STORAGE_KEY_AYU = "migi_ayu_lestari_birthday_doc_v3";

const initialDocumentData = {
  namaLengkap: "Migi Ayu Lestari",
  tebakanTanggalLahir: "16 Desember 2008 (keknya)",
  tahunLahirAsli: "Belum dikonfirmasi",
  opsiHadiahBuku: "Belum dipilih",
  catatanJudulBuku: "-",
  pesanTerakhir: "Belum diisi",
  jumlahBalonDipecahkan: 0,
  statusBukaStickerTopOfTheYear: false,
  waktuSubmit: null
};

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

window.ayuDocumentData = loadDocumentData();

window.catatBalonDipecahkan = function (total) {
  window.ayuDocumentData.jumlahBalonDipecahkan = total;
  try {
    localStorage.setItem(STORAGE_KEY_AYU, JSON.stringify(window.ayuDocumentData));
  } catch (err) {}
};

window.tandaiStickerDibuka = function () {
  window.ayuDocumentData.statusBukaStickerTopOfTheYear = true;
  try {
    localStorage.setItem(STORAGE_KEY_AYU, JSON.stringify(window.ayuDocumentData));
  } catch (err) {}
};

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

  console.log("=== DATA TERBARU DOCUMENT.JS (MIGI AYU LESTARI) ===");
  console.table(window.ayuDocumentData);

  return window.ayuDocumentData;
};

window.cekDocumentJS = function () {
  console.log("Isi document.js terbaru:", window.ayuDocumentData);
  return window.ayuDocumentData;
};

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
