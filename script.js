// عدّلي هنا أسماء الكتب ودرجات الألوان (6 رفوف × 5 كتب = 30 كتاب)
const shelves = [
  [
    { title: "الميكانيكا المتوسطة", color: "#c9aa6b", text: "#2c2214", cover: "Untitled223.jpg" },
    { title: "المدخل لطرق التدريس", color: "#6f8d9c", text: "#2c2214", cover: "Untitled222.jpg" },
    { title: "توبولوجيا الاعداد", color: "#4e7d65", text: "#ffff00", cover: "Untitled221.jpg" },
    { title: "ABSTRACT ALGEBRA", color: "#F3E2C5", text: "#2c2214", cover: "Untitled301_20261224170047.jpg"", link:"https://www.scribd.com/document/928137814/Abstract-Algebra-Israel-N-Herstein-3rd-Ed-Upper-Saddle-River-N-J-New-Jersey-1996-Prentice-Hall-Inc-9780133745627-e0938e6464af8a0" },
    { title: " الميكانيكا الهندسية", color: "#8c2f2b", text: "#ffffff", cover: "Untitled301_20261224172016.jpg" },
  ],
  [
    { title: " الدوال الخاصة", color: "#1B636A", text: "#ffffff", cover: "https://raw.githubusercontent.com/MathZawiaMaktaba/Maktabaty/refs/heads/main/1798116946749.jpg" },
    { title: "الرياضة ٢", color: "#E5C38A", text: "#2b1d12", cover: "1798117988921.jpg" },
    { title: "جبر المصفوفات", color: "#4A7FB0", text: "#222222" , cover: "Screenshot_20261224_153746_Chrome.png" },
    { title: "الرياضة ١", color: "#EBDDB4", text: "#ffffff", cover: "Untitled301_20261224213406.jpg" },
    { title: "جبر المجرد", color: "#4A7FB0", text: "#222222", cover: "Untitled301_20261224154113.jpg" },
  ],
  [
    { title: "علم الرياضيات", color: "#EEEDE9", text: "#1b1b1b", cover: "Untitled301_20261224214033.jpg", link: "https://www.scribd.com/document/928137814/Abstract-Algebra-Israel-N-Herstein-3rd-Ed-Upper-Saddle-River-N-J-New-Jersey-1996-Prentice-Hall-Inc-9780133745627-e0938e6464af8a0"},
    { title: "الرياضة الجزء الثاني", color: "#E6D29C", text: "#ffffff", cover: "Untitled301_20261224214012.jpg" },
    { title: "الرياضة الجزء الاول", color: "#EDDFBA", text: "#ffffff", cover: "Untitled301_20261224213955.jpg" },
    { title: "مبادئ الرياضيات", color: "#000105", text: "#f4f4f6", cover: "Untitled301_20261224213936.jpg" },
    { title: "مبادئ الرياضيات (١)", color: "#60417A", text: "#ffffff", cover: "Untitled301_20261224213917.jpg" }
  ],
  [
    { title: "الاحصاء", color: "#E3E3E3", text: "#ffffff", cover: "Untitled301_20261224213657.jpg" },
    { title: "المعادلات التفاضلية التطبيقية", color: "#8F8C80", text: "#ffffff", cover: "Untitled301_20261224213841.jpg" },
    { title: "متغيرات عشوائية", color: "#DBCFD1", text: "#111111", cover: "Untitled301_20261224213815.jpg" },
    { title: "الجبر المجرد", color: "#1874B7", text: "#ffffff", cover: "Untitled301_20261224213750.jpg" },
    { title: "تحليل حقيقي ", color: "#BE1D25", text: "#ffffff", cover: "Untitled301_20261224213900.jpg" }
  ],
  [
    { title: "MATHEMATICAL", color: "#9FA5BD", text: "#1b1b1b", cover: "Untitled301_20261224213625.jpg" },
    { title: "Measurement & Instrumentation", color: "#9F0C26", text: "#ffffff", cover: "Untitled301_20261224213604.jpg" },
    { title: "Modern Trigonometry Analysis and Applications", color: "#0B0100", text: "#ffffff", cover: "Untitled301_20261224213545.jpg" },
    { title: "TECHNICAL MATHEMATICS WITH CALCULUS", color: "#7B96BE", text: "#f4f4f6", cover: "Untitled301_20261224213519.jpg" },
    { title: "NUMERICAL METHODS", color: "#F7F9F6", text: "#ffffff", cover: "Untitled301_20261224213723.jpg" }
  ],
  [
    { title: "الاساسيات في علم الرياضيات", color: "#0770A9", text: "#1b1b1b", cover: "Untitled301_20261224213452.jpg" },
    { title: "كتاب الرياضيات", color: "#BA9165", text: "#ffffff", cover: "Untitled301_20261224213425.jpg" }
  ],
];

const library = document.getElementById("library");

shelves.forEach((books) => {
  const shelf = document.createElement("section");
  shelf.className = "shelf";

  const track = document.createElement("div");
  track.className = "track";

  books.forEach((book) => {
    const slot = document.createElement("div");
    slot.className = "slot";
    slot.innerHTML = `
    let pressTimer;
slot.addEventListener("touchstart", () => {
  pressTimer = window.setTimeout(() => {
    if (book.link) {
      window.open(book.link, "_blank");
    }
  }, 500); // 500 مللي ثانية للضغطة المطولة
});

slot.addEventListener("touchend", () => {
  clearTimeout(pressTimer);
});

      <div class="book-3d">
        <div class="face front" style="background-color:${book.color};">
          ${book.cover ? `<img class="cover" src="${book.cover}" alt="${book.title}" onerror="this.remove()">` : ""}
        </div>
        <div class="face back"></div>
        <div class="face spine" style="background:${book.color}; color:${book.text};">
          <span class="spine-text">${book.title}</span>
        </div>
        <div class="face pages"></div>
      </div>
    `;
    
    slot.addEventListener("click", () => {
      const active = slot.classList.contains("active");
      track.querySelectorAll(".slot").forEach((el) => el.classList.remove("active"));
      if (!active) slot.classList.add("active");
    });

    track.appendChild(slot);
  });

  const ledge = document.createElement("div");
  ledge.className = "ledge";

  shelf.appendChild(track);
  shelf.appendChild(ledge);
  library.appendChild(shelf);
});
