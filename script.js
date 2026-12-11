
/* =====================================
   ASISTEN AI RPL SMKN 9 MEDAN
   PURE JAVASCRIPT - TANPA PHP
===================================== */

// ELEMENT HTML
const openAI = document.getElementById("openAI");
const closeAI = document.getElementById("closeAI");
const chatWindow = document.getElementById("chatWindow");

const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");

const chatMessages = document.getElementById("chatMessages");
const quickPrompts = document.getElementById("quickPrompts");

let isLoading = false;
let conversation = [];


/* =====================================
   MEMBUKA DAN MENUTUP CHAT
===================================== */

openAI.addEventListener("click", () => {
  chatWindow.hidden = false;
  openAI.hidden = true;
  userInput.focus();
});

function closeChat() {
  chatWindow.hidden = true;
  openAI.hidden = false;
}

closeAI.addEventListener("click", closeChat);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !chatWindow.hidden) {
    closeChat();
  }
});


/* =====================================
   MENAMPILKAN PESAN
===================================== */

function addMessage(text, role) {
  const bubble = document.createElement("div");

  bubble.className =
    role === "user"
      ? "message user-message"
      : "message bot-message";

  bubble.textContent = text;

  chatMessages.appendChild(bubble);

  chatMessages.scrollTop = chatMessages.scrollHeight;

  return bubble;
}


/* =====================================
   DATABASE PENGETAHUAN RPL
===================================== */

const knowledge = [

  {
    keywords: ["halo", "hai", "hello", "hi", "assalamualaikum"],
    answers: [
      "Halo! Selamat datang di Asisten RPL SMKN 9 Medan. Ada yang bisa saya bantu?",
      "Hai! Saya Asisten RPL. Silakan tanyakan seputar pemrograman dan teknologi.",
      "Halo! Mau belajar coding atau mencari informasi seputar RPL?"
    ]
  },

  {
    keywords: ["siapa kamu", "nama kamu", "asisten"],
    answers: [
      "Saya adalah Asisten AI Jurusan Rekayasa Perangkat Lunak SMKN 9 Medan.",
      "Saya Asisten RPL, chatbot yang membantu siswa memahami materi teknologi dan pemrograman."
    ]
  },

  {
    keywords: ["rpl", "rekayasa perangkat lunak"],
    answers: [
      "RPL adalah Rekayasa Perangkat Lunak. Jurusan ini mempelajari pembuatan aplikasi, website, database, dan pengembangan perangkat lunak.",
      "RPL merupakan bidang keahlian yang berfokus pada analisis, perancangan, pembuatan, pengujian, dan pemeliharaan perangkat lunak."
    ]
  },

  {
    keywords: ["html"],
    answers: [
      "HTML adalah bahasa markup untuk membuat struktur halaman website. Contohnya heading, paragraf, gambar, tabel, dan formulir.",
      "HTML merupakan fondasi website. HTML menentukan struktur konten, sedangkan CSS mengatur tampilannya."
    ]
  },

  {
    keywords: ["css"],
    answers: [
      "CSS adalah bahasa stylesheet untuk mengatur tampilan website, seperti warna, ukuran teks, jarak, layout, dan animasi.",
      "CSS digunakan untuk mempercantik HTML agar website terlihat lebih menarik dan responsif."
    ]
  },

  {
    keywords: ["javascript", "js"],
    answers: [
      "JavaScript adalah bahasa pemrograman yang membuat website menjadi interaktif, seperti tombol, animasi, validasi formulir, dan chatbot.",
      "JavaScript dapat digunakan untuk mengatur interaksi pengguna pada website dan mengolah data."
    ]
  },

  {
    keywords: ["database", "basis data"],
    answers: [
      "Database adalah tempat untuk menyimpan dan mengelola data secara terstruktur. Contohnya data siswa, guru, nilai, dan transaksi.",
      "Dalam RPL, database digunakan agar aplikasi dapat menyimpan, mencari, mengubah, dan menghapus informasi."
    ]
  },

  {
    keywords: ["mysql", "sql"],
    answers: [
      "MySQL adalah sistem manajemen database relasional. SQL digunakan untuk mengelola data di dalam database.",
      "Contoh perintah SQL adalah SELECT untuk mengambil data, INSERT untuk menambahkan data, UPDATE untuk mengubah data, dan DELETE untuk menghapus data."
    ]
  },

  {
    keywords: ["php"],
    answers: [
      "PHP adalah bahasa pemrograman yang sering digunakan untuk pengembangan website bagian backend atau server.",
      "PHP dapat menghubungkan website dengan database dan memproses data dari formulir."
    ]
  },

  {
    keywords: ["python"],
    answers: [
      "Python adalah bahasa pemrograman yang memiliki sintaks relatif mudah dibaca. Python digunakan untuk pengembangan aplikasi, otomatisasi, analisis data, dan AI.",
      "Python cocok dipelajari oleh pemula karena penulisannya cukup sederhana."
    ]
  },

  {
    keywords: ["java"],
    answers: [
      "Java adalah bahasa pemrograman berorientasi objek yang digunakan untuk membuat aplikasi desktop, backend, dan aplikasi Android.",
      "Java menggunakan konsep seperti class, object, inheritance, dan polymorphism."
    ]
  },

  {
    keywords: ["pemrograman", "coding", "program"],
    answers: [
      "Pemrograman adalah proses memberikan instruksi kepada komputer untuk menjalankan tugas tertentu.",
      "Belajar coding bisa dimulai dari HTML, CSS, JavaScript, kemudian mempelajari bahasa pemrograman seperti Java atau Python."
    ]
  },

  {
    keywords: ["algoritma"],
    answers: [
      "Algoritma adalah urutan langkah-langkah logis dan sistematis untuk menyelesaikan suatu masalah.",
      "Contoh sederhana algoritma adalah langkah menghitung luas persegi: masukkan sisi, kalikan sisi dengan sisi, lalu tampilkan hasil."
    ]
  },

  {
    keywords: ["flowchart"],
    answers: [
      "Flowchart adalah diagram yang menggambarkan alur proses atau algoritma menggunakan simbol-simbol tertentu.",
      "Flowchart membantu programmer memahami urutan proses sebelum menulis kode program."
    ]
  },

  {
    keywords: ["pkl", "praktik kerja lapangan"],
    answers: [
      "PKL atau Praktik Kerja Lapangan adalah kegiatan pembelajaran di dunia kerja untuk mendapatkan pengalaman dan menerapkan keterampilan yang dipelajari di sekolah.",
      "Tujuan PKL adalah mengenalkan siswa pada lingkungan kerja, meningkatkan keterampilan, kedisiplinan, dan tanggung jawab."
    ]
  },

  {
    keywords: ["lsp", "sertifikasi"],
    answers: [
      "LSP adalah Lembaga Sertifikasi Profesi yang melaksanakan sertifikasi kompetensi kerja sesuai skema dan ketentuan yang berlaku.",
      "Sertifikasi kompetensi dapat menjadi bukti bahwa seseorang telah memenuhi standar kompetensi pada bidang tertentu."
    ]
  },

  {
    keywords: ["laboratorium", "lab rpl", "fasilitas lab"],
    answers: [
      "Contoh fasilitas laboratorium RPL antara lain komputer, monitor, keyboard, mouse, jaringan internet, proyektor, dan perangkat pendukung praktikum.",
      "Laboratorium RPL biasanya digunakan untuk praktik pemrograman, pengembangan website, pengelolaan database, dan pengujian aplikasi."
    ]
  },

  {
    keywords: ["kurikulum"],
    answers: [
      "Kurikulum RPL mencakup pembelajaran dasar pemrograman, algoritma, pemrograman web, basis data, pengembangan perangkat lunak, dan materi kejuruan lainnya sesuai kurikulum sekolah.",
      "Pembelajaran RPL menggabungkan teori dan praktik agar siswa memahami konsep sekaligus mampu membuat aplikasi."
    ]
  },

  {
    keywords: ["website", "web"],
    answers: [
      "Website adalah kumpulan halaman yang dapat diakses melalui internet atau jaringan lokal menggunakan browser.",
      "Website biasanya dibuat menggunakan HTML, CSS, dan JavaScript. Backend dan database dapat ditambahkan sesuai kebutuhan."
    ]
  },

  {
    keywords: ["frontend", "front end"],
    answers: [
      "Frontend adalah bagian aplikasi yang berinteraksi langsung dengan pengguna. Contohnya tampilan, tombol, menu, dan formulir."
    ]
  },

  {
    keywords: ["backend", "back end"],
    answers: [
      "Backend adalah bagian aplikasi yang bekerja di belakang layar, seperti mengelola data, autentikasi, dan komunikasi dengan database."
    ]
  },

  {
    keywords: ["responsive", "responsif"],
    answers: [
      "Responsive web design adalah teknik membuat website agar tampilannya menyesuaikan ukuran layar HP, tablet, laptop, dan perangkat lainnya.",
      "CSS Media Queries, Flexbox, dan Grid merupakan beberapa teknik untuk membuat website responsif."
    ]
  },

  {
    keywords: ["bootstrap"],
    answers: [
      "Bootstrap adalah framework CSS yang menyediakan komponen siap pakai seperti navbar, tombol, card, dan grid untuk mempercepat pembuatan website."
    ]
  },

  {
    keywords: ["xampp"],
    answers: [
      "XAMPP adalah paket perangkat lunak yang menyediakan server lokal, termasuk Apache, MariaDB, PHP, dan Perl. XAMPP sering digunakan untuk belajar pengembangan web."
    ]
  },

  {
    keywords: ["git", "github"],
    answers: [
      "Git adalah sistem version control untuk mencatat perubahan kode. GitHub adalah platform untuk menyimpan dan berkolaborasi pada proyek menggunakan Git."
    ]
  },

  {
    keywords: ["vercel", "hosting", "deploy"],
    answers: [
      "Vercel adalah platform untuk melakukan deployment website dan aplikasi frontend. Vercel dapat terhubung dengan GitHub untuk memperbarui website secara otomatis."
    ]
  },

  {
    keywords: ["terima kasih", "makasih", "thanks"],
    answers: [
      "Sama-sama! Semoga penjelasannya membantu.",
      "Dengan senang hati. Tetap semangat belajar RPL!",
      "Sama-sama! Jangan berhenti belajar dan mencoba hal baru."
    ]
  },

  {
    keywords: ["bye", "dadah", "sampai jumpa"],
    answers: [
      "Sampai jumpa! Semangat belajar dan berkarya!",
      "Terima kasih sudah menggunakan Asisten RPL. Sampai bertemu lagi!"
    ]
  }

];


/* =====================================
   MEMILIH JAWABAN
===================================== */

function getRandomAnswer(answers) {
  return answers[
    Math.floor(Math.random() * answers.length)
  ];
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getBotResponse(question) {
  const input = normalizeText(question);

  // Mencari kata kunci yang cocok
  for (const item of knowledge) {

    const matched = item.keywords.some(keyword => {
      const key = normalizeText(keyword);

      return input.includes(key);
    });

    if (matched) {
      return getRandomAnswer(item.answers);
    }
  }

  // Jawaban jika tidak ditemukan
  return "Maaf, saya belum memiliki informasi tentang pertanyaan tersebut. Coba tanyakan tentang RPL, HTML, CSS, JavaScript, database, PKL, LSP, atau teknologi lainnya.";
}


/* =====================================
   MEMPROSES PERTANYAAN
===================================== */

async function askAI(question) {
  if (isLoading || !question.trim()) return;

  isLoading = true;

  // Tampilkan pesan pengguna
  addMessage(question, "user");

  conversation.push({
    role: "user",
    content: question
  });

  // Batasi riwayat
  if (conversation.length > 20) {
    conversation.shift();
  }

  sendButton.disabled = true;
  userInput.disabled = true;

  const loading = addMessage(
    "Asisten sedang berpikir...",
    "bot"
  );

  // Simulasi waktu berpikir
  await new Promise(resolve => setTimeout(resolve, 500));

  try {

    const answer = getBotResponse(question);

    loading.textContent = answer;

    conversation.push({
      role: "assistant",
      content: answer
    });

  } catch (error) {

    console.error(error);

    loading.textContent =
      "Maaf, terjadi kesalahan saat memproses pertanyaan.";

  } finally {

    isLoading = false;

    sendButton.disabled = false;
    userInput.disabled = false;

    if (!chatWindow.hidden) {
      userInput.focus();
    }

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}


/* =====================================
   FORM PENGIRIMAN
===================================== */

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = userInput.value.trim();

  if (!question || isLoading) return;

  userInput.value = "";
  userInput.style.height = "auto";

  askAI(question);
});


/* =====================================
   ENTER DAN SHIFT + ENTER
===================================== */

userInput.addEventListener("keydown", (event) => {

  if (
    event.key === "Enter" &&
    !event.shiftKey &&
    !event.isComposing
  ) {

    event.preventDefault();

    chatForm.requestSubmit();
  }

});


/* =====================================
   AUTO RESIZE TEXTAREA
===================================== */

userInput.addEventListener("input", () => {

  userInput.style.height = "auto";

  userInput.style.height =
    Math.min(userInput.scrollHeight, 100) + "px";

});


/* =====================================
   QUICK PROMPTS
===================================== */

quickPrompts.addEventListener("click", (event) => {

  const button = event.target.closest(
    "button[data-prompt]"
  );

  if (!button || isLoading) return;

  askAI(button.dataset.prompt);

});
