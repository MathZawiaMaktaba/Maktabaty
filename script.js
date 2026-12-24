const shelves = [
  {
    name: "الرف الأول",
    books: [
      { title: "التحليل الحقيقي", author: "مرجع جامعي", desc: "ملخصات ومحاضرات PDF.", color: "#2b4c7e", height: "185px", link: "#" },
      { title: "التحليل الدالي", author: "مرجع جامعي", desc: "فضاءات هيلبرت وتطبيقات.", color: "#6c3448", height: "170px", link: "#" },
      { title: "التحليل المركب", author: "مرجع جامعي", desc: "الدوال المركبة والتكامل.", color: "#2e6f5e", height: "180px", link: "#" },
      { title: "التحليل العددي", author: "مرجع جامعي", desc: "طرق الحل التقريبي.", color: "#8c5a2b", height: "165px", link: "#" },
      { title: "معادلات تفاضلية", author: "مرجع جامعي", desc: "شروحات ونماذج امتحانات.", color: "#3d405b", height: "190px", link: "#" }
    ]
  },
  {
    name: "الرف الثاني",
    books: [
      { title: "الجبر الخطي", author: "مرجع جامعي", desc: "المصفوفات والفضاءات المتجهة.", color: "#7f4f24", height: "175px", link: "#" },
      { title: "الجبر المجرد", author: "مرجع جامعي", desc: "الزمر والحلقات والحقول.", color: "#3b6978", height: "185px", link: "#" },
      { title: "الجبر المتقدم", author: "مرجع جامعي", desc: "نظريات وتطبيقات متقدمة.", color: "#5e4b8b", height: "170px", link: "#" },
      { title: "توبولوجي", author: "مرجع جامعي", desc: "الفضاءات التوبولوجية.", color: "#9b2226", height: "180px", link: "#" },
      { title: "المنطق الرياضي", author: "مرجع جامعي", desc: "أسس البراهين الرياضية.", color: "#284b63", height: "165px", link: "#" }
    ]
  },
  {
    name: "الرف الثالث",
    books: [
      { title: "المجموعات الضبابية", author: "دراسات عليا", desc: "مقدمة في Fuzzy Logic.", color: "#4a5759", height: "180px", link: "#" },
      { title: "المجموعات التقريبية", author: "دراسات عليا", desc: "مقدمة في Rough Sets.", color: "#6b705c", height: "170px", link: "#" },
      { title: "الإحصاء الرياضي", author: "مرجع جامعي", desc: "الاحتمالات والتوزيعات.", color: "#1d3557", height: "188px", link: "#" },
      { title: "الهندسة التحليلية", author: "مرجع جامعي", desc: "المفاهيم الأساسية والتمارين.", color: "#7a3e3e", height: "168px", link: "#" },
      { title: "نظرية الأعداد", author: "مرجع جامعي", desc: "الأعداد الأولية والتطابقات.", color: "#3a5a40", height: "178px", link: "#" }
    ]
  },
  {
    name: "الرف الرابع",
    books: [
      { title: "الكتاب 16", author: "مؤلف", desc: "وصف مختصر للكتاب.", color: "#5c4033", height: "175px", link: "#" },
      { title: "الكتاب 17", author: "مؤلف", desc: "وصف مختصر للكتاب.", color: "#2a6f97", height: "185px", link: "#" },
      { title: "الكتاب 18", author: "مؤلف", desc: "وصف مختصر للكتاب.", color: "#6d597a", height: "168px", link: "#" },
      { title: "الكتاب 19", author: "مؤلف", desc: "وصف مختصر للكتاب.", color: "#b56576", height: "182px", link: "#" },
      { title: "الكتاب 20", author: "مؤلف", desc: "وصف مختصر للكتاب.", color: "#354f52", height: "174px", link: "#" }
    ]
  }
];

const bookshelfEl = document.getElementById("bookshelf");
const modal = document.getElementById("bookModal");
const closeModalBtn = document.getElementById("closeModal");
const modalCover = document.getElementById("modalCover");
const modalShelf = document.getElementById("modalShelf");
const modalTitle = document.getElementById("modalTitle");
const modalAuthor = document.getElementById("modalAuthor");
const modalDesc = document.getElementById("modalDesc");
const modalLink = document.getElementById("modalLink");

// بناء الرفوف والكتب
shelves.forEach((shelf) => {
  const shelfWrapper = document.createElement("section");
  shelfWrapper.className = "shelf-wrapper";

  const label = document.createElement("div");
  label.className = "shelf-label";
  label.textContent = shelf.name;

  const row = document.createElement("div");
  row.className = "books-row";

  shelf.books.forEach((book, index) => {
    const spine = document.createElement("div");
    spine.className = "book-spine";
    spine.style.setProperty("--book-color", book.color);
    spine.style.setProperty("--book-height", book.height);

    spine.innerHTML = `
      <span class="spine-title">${book.title}</span>
      <span class="spine-num">${index + 1}</span>
    `;

    spine.addEventListener("click", () => {
      modalShelf.textContent = shelf.name;
      modalTitle.textContent = book.title;
      modalAuthor.textContent = book.author;
      modalDesc.textContent = book.desc;
      modalCover.style.background = book.color;
      modalLink.href = book.link;
      modal.classList.add("active");
    });

    row.appendChild(spine);
  });

  shelfWrapper.appendChild(label);
  shelfWrapper.appendChild(row);
  bookshelfEl.appendChild(shelfWrapper);
});

// إغلاق النافذة
closeModalBtn.addEventListener("click", () => modal.classList.remove("active"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("active");
});
