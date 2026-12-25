# 🔍 Text Repetition Checker (Detektor Pengulangan Kata / Spam Text)

Aplikasi penganalisis teks (*Text Repetition Checker*) berbasis JavaScript murni untuk menghitung jumlah kata dan karakter secara instan, memetakan frekuensi kemunculan kosakata, serta mendeteksi indikasi pengulangan spam berlebihan pada sebuah kalimat.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Regular Expression Word Extraction (`match(/\b...\b/g)`):**
   Memanfaatkan ekspresi reguler untuk mengekstrak kumpulan kata valid dari string teks sambil mengabaikan spasi berlebih dan tanda baca.
2. **Frequency Mapping Object:**
   Menerapkan struktur objek JavaScript (*dictionary/hash map*) guna menghitung akumulasi kemunculan setiap kata secara efisien.
3. **Dynamic Alert Threshold & Sorting:**
   Mengurutkan data frekuensi dari yang tertinggi (`.sort()`) serta mengevaluasi ambang batas persentase kemunculan untuk memicu status peringatan spam secara dinamis.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Area textarea masukan, kartu statistik, kotak alert, & list frekuensi
├── style.css        # Desain Neobrutalism pink-pop, status badge warna, & bayangan keras
└── script.js        # Logika pemetaan kata RegExp, frekuensi counter, & DOM reaktif
