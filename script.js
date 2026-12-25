// --- AMBIL ELEMEN DOM ---
const inputText = document.getElementById("input-text");
const statWords = document.getElementById("stat-words");
const statChars = document.getElementById("stat-chars");
const alertBox = document.getElementById("alert-box");
const alertIcon = document.getElementById("alert-icon");
const alertTitle = document.getElementById("alert-title");
const alertDesc = document.getElementById("alert-desc");
const freqList = document.getElementById("freq-list");

// --- FUNGSI ANALISIS TEKS ---
function analyzeText() {
    const text = inputText.value.trim();

    // 1. Hitung Karakter
    statChars.textContent = text.length;

    if (!text) {
        statWords.textContent = "0";
        alertBox.className = "alert-box safe";
        alertIcon.textContent = "✨";
        alertTitle.textContent = "Teks Kosong";
        alertDesc.textContent = "Masukkan kalimat untuk mulai menganalisis.";
        freqList.innerHTML = `<span class="placeholder-freq">Belum ada data untuk dianalisis.</span>`;
        return;
    }

    // 2. Pisahkan Teks Menjadi Array Kata (ubah ke huruf kecil & bersihkan tanda baca)
    const words = text.toLowerCase().match(/\b[a-zà-ÿ0-9]+\b/g) || [];
    statWords.textContent = words.length;

    if (words.length === 0) {
        freqList.innerHTML = `<span class="placeholder-freq">Tidak ada kata valid ditemukan.</span>`;
        return;
    }

    // 3. Hitung Frekuensi Kemunculan Masing-Masing Kata
    const frequencyMap = {};
    words.forEach(word => {
        frequencyMap[word] = (frequencyMap[word] || 0) + 1;
    });

    // Urutkan kata berdasarkan frekuensi terbanyak
    const sortedWords = Object.keys(frequencyMap).sort((a, b) => frequencyMap[b] - frequencyMap[a]);

    // 4. Deteksi Spam / Pengulangan Berlebihan
    const maxCount = frequencyMap[sortedWords[0]];
    const maxWord = sortedWords[0];
    const percentage = (maxCount / words.length) * 100;

    if (maxCount >= 4 || percentage > 35) {
        alertBox.className = "alert-box danger";
        alertIcon.textContent = "🚨";
        alertTitle.textContent = "Terdeteksi Spam Kata!";
        alertDesc.textContent = `Kata "${maxWord}" diulang sebanyak ${maxCount} kali (${Math.round(percentage)}% dari total teks).`;
    } else if (maxCount >= 3) {
        alertBox.className = "alert-box warning";
        alertIcon.textContent = "⚠️";
        alertTitle.textContent = "Peringatan Pengulangan";
        alertDesc.textContent = `Kata "${maxWord}" cukup sering diulang (${maxCount} kali).`;
    } else {
        alertBox.className = "alert-box safe";
        alertIcon.textContent = "✨";
        alertTitle.textContent = "Teks Normal & Aman";
        alertDesc.textContent = "Variasi kata sudah cukup baik dan wajar.";
    }

    // 5. Render Daftar Frekuensi Kata ke DOM
    freqList.innerHTML = "";
    sortedWords.forEach(word => {
        const count = frequencyMap[word];
        const isSpam = count >= 3;

        const tag = document.createElement("div");
        tag.className = `freq-tag ${isSpam ? "spam" : ""}`;
        tag.innerHTML = `${word}: <span>${count}x</span>`;
        freqList.appendChild(tag);
    });
}

// --- EVENT LISTENER ---
inputText.addEventListener("input", analyzeText);
