// عدّلي هنا أسماء الكتب ودرجات الألوان (5 رفوف × 5 كتب = 20 كتاب)
const shelves = [
  [
    { title: "الميكانيكا المتوسطة", color: "#c9aa6b", text: "#2c2214" ,cover: "https://github.com/MathZawiaMaktaba/Maktabaty/blob/99ed97e2523d9d31ffb916271e1556259699860d/Untitled223.jpg" },
    { title: "المدخل لطرق التدريس", color: "#6f8d9c", text: "#ffffff" ,cover: "Untitled222.jpg" },
    { title: "توبولوجيا الاعداد", color: "#4e7d65", text: "#f7f3e3" ,cover: "Untitled223.jpg" },
    { title: "ABSTRACT ALGEBRA", color: "#c9aa6b", text: "#ffffff" ,cover: "Screenshot_20261223_210932_Chrome.png" },
    { title: " الميكانيكا الهندسية", color: "#8c2f2b", text: "#ffffff" ,cover: "Untitled221.jpg" },
  ],
  [
    { title: " الدوال الخاصة", color: "#1B636A", text: "#ffffff" ,cover: "https://raw.githubusercontent.com/MathZawiaMaktaba/Maktabaty/refs/heads/main/1798116946749.jpg" },
    { title: "الرياضة ٢", color: "#E5C38A", text: "#2b1d12" ,cover: "https://github.com/MathZawiaMaktaba/Maktabaty/blob/main/1798117988921.jpg" },
    { title: "جبر المصفوفات", color: "#6b705c", text: "#ffffff" },
    { title: "جبر المجرد", color: "#a5a58d", text: "#222222" cover: "https://github.com/MathZawiaMaktaba/Maktabaty/blob/a84c50b2ca8509c131f2d446511d612a05b22962/Untitled301_20261224154113.jpg" },,
    { title: "كتاب 10", color: "#4a4e69", text: "#ffffff" }
  ],
  [
    { title: "كتاب 11", color: "#9a8c98", text: "#1b1b1b" },
    { title: "كتاب 12", color: "#582f0e", text: "#ffffff" },
    { title: "كتاب 13", color: "#7f4f24", text: "#ffffff" },
    { title: "كتاب 14", color: "#333d29", text: "#f4f4f6" },
    { title: "كتاب 15", color: "#656d4a", text: "#ffffff" }
  ],
  [
    { title: "كتاب 16", color: "#7209b7", text: "#ffffff" },
    { title: "كتاب 17", color: "#2b2d42", text: "#ffffff" },
    { title: "كتاب 18", color: "#8d99ae", text: "#111111" },
    { title: "كتاب 19", color: "#780000", text: "#ffffff" },
    { title: "كتاب 20", color: "#003049", text: "#ffffff" }
  ]
  [
    { title: "كتاب 21", color: "#9a8c98", text: "#1b1b1b" },
    { title: "كتاب 22", color: "#582f0e", text: "#ffffff" },
    { title: "كتاب 23", color: "#7f4f24", text: "#ffffff" },
    { title: "كتاب 24", color: "#656d4a", text: "#ffffff" }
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
      <div class="book-3d">
        <div class="face front" style="background:${book.color};"></div>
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
