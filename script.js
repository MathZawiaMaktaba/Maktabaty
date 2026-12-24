// =========================================================
// هنا تقدري تعدلي أسماء الكتب ودرجات الألوان (20 كتاب)
// =========================================================
const books = [
  // الرف الأول (1 - 5)
  { title: "الكتاب الأول",  color: "#c9aa6b", textColor: "#2c2214", image: "" },
  { title: "الكتاب الثاني", color: "#6f8d9c", textColor: "#ffffff", image: "" },
  { title: "الكتاب الثالث", color: "#4e7d65", textColor: "#f7f3e3", image: "" },
  { title: "الكتاب الرابع", color: "#5e3d28", textColor: "#ffffff", image: "" },
  { title: "الكتاب الخامس", color: "#8c2f2b", textColor: "#ffffff", image: "" },

  // الرف الثاني (6 - 10)
  { title: "الكتاب السادس",  color: "#3d5a80", textColor: "#ffffff", image: "" },
  { title: "الكتاب السابع",  color: "#d4a373", textColor: "#2b1d12", image: "" },
  { title: "الكتاب الثامن",  color: "#6b705c", textColor: "#ffffff", image: "" },
  { title: "الكتاب التاسع",  color: "#a5a58d", textColor: "#222222", image: "" },
  { title: "الكتاب العاشر",  color: "#4a4e69", textColor: "#ffffff", image: "" },

  // الرف الثالث (11 - 15)
  { title: "الكتاب 11", color: "#9a8c98", textColor: "#1b1b1b", image: "" },
  { title: "الكتاب 12", color: "#582f0e", textColor: "#ffffff", image: "" },
  { title: "الكتاب 13", color: "#7f4f24", textColor: "#ffffff", image: "" },
  { title: "الكتاب 14", color: "#333d29", textColor: "#f4f4f6", image: "" },
  { title: "الكتاب 15", color: "#656d4a", textColor: "#ffffff", image: "" },

  // الرف الرابع (16 - 20)
  { title: "الكتاب 16", color: "#7209b7", textColor: "#ffffff", image: "" },
  { title: "الكتاب 17", color: "#2b2d42", textColor: "#ffffff", image: "" },
  { title: "الكتاب 18", color: "#8d99ae", textColor: "#111111", image: "" },
  { title: "الكتاب 19", color: "#780000", textColor: "#ffffff", image: "" },
  { title: "الكتاب 20", color: "#003049", textColor: "#ffffff", image: "" }
];

const libraryContainer = document.getElementById("libraryContainer");
const booksPerShelf = 5; // 5 كتب في كل رف = 4 رفوف

function renderLibrary() {
  libraryContainer.innerHTML = "";

  for (let i = 0; i < books.length; i += booksPerShelf) {
    const shelfBooks = books.slice(i, i + booksPerShelf);

    const viewport = document.createElement("section");
    viewport.className = "shelf-viewport";

    const track = document.createElement("div");
    track.className = "bookshelf-track";

    shelfBooks.forEach((book) => {
      const slot = document.createElement("div");
      slot.className = "book-slot";

      const frontStyle = book.image
        ? `background-image: url('${book.image}'); background-color: #111;`
        : `background: ${book.color};`;

      slot.innerHTML = `
        <div class="book-3d">
          <div class="book-face book-front" style="${frontStyle}"></div>
          <div class="book-face book-back"></div>
          <div class="book-face book-spine" style="background: ${book.color}; color: ${book.textColor};">
            <span class="book-spine-text">${book.title}</span>
          </div>
          <div class="book-face book-pages"></div>
        </div>
      `;

      // عند الضغط على الكتاب يلتف ويُعرض، ولو ضغطتِ عليه مرة ثانية يرجع للرف
      slot.addEventListener("click", () => {
        const isAlreadyActive = slot.classList.contains("active");

        // يرجّع كل الكتب في نفس الرف لوضعها الطبيعي
        track.querySelectorAll(".book-slot").forEach((s) => s.classList.remove("active"));

        if (!isAlreadyActive) {
          slot.classList.add("active");
        }
      });

      track.appendChild(slot);
    });

    const ledge = document.createElement("div");
    ledge.className = "shelf-ledge";

    viewport.appendChild(track);
    viewport.appendChild(ledge);
    libraryContainer.appendChild(viewport);
  }
}

renderLibrary();
