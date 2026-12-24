const books = [
  {
    title: "الميكانيكا المتوسطة",
    author: "أ. محمد أحمد قدري · د. علي محمد عوين",
    publisher: "كلية العلوم - جامعة الفاتح | منشورات ELGA",
    bg: "linear-gradient(135deg, #f3e5c3 0%, #e5cd98 100%)",
    spineColor: "#c9aa6b",
    textColor: "#2c2214",
    image: ""
  },
  {
    title: "المدخل لطرق التدريس العامة في الرياضيات والعلوم",
    author: "د. غالب محمود الطويل",
    publisher: "جامعة التحدي - سرت",
    bg: "linear-gradient(135deg, #b8cdd8 0%, #8faab8 100%)",
    spineColor: "#6f8d9c",
    textColor: "#122129",
    image: ""
  },
  {
    title: "مقدمة في تبولوجيا الأعداد",
    author: "د. أمير عبد المجيد الخواجة · أ. محمد محمد إدريس",
    publisher: "منشورات جامعة سرت",
    bg: "linear-gradient(135deg, #77a88f 0%, #4e7d65 100%)",
    spineColor: "#3e6953",
    textColor: "#f7f3e3",
    image: ""
  },
  {
    title: "Abstract Algebra (3rd Ed.)",
    author: "I. N. Herstein",
    publisher: "Classic Textbook Edition",
    bg: "linear-gradient(135deg, #efe7d6 0%, #d8c8ad 100%)",
    spineColor: "#5e3d28",
    textColor: "#2b1d12",
    image: ""
  },
  {
    title: "الميكانيكا الهندسية - الديناميكا",
    author: "ج. ل. ميريام",
    publisher: "المجلد الثاني - مركز الكتب الأردني",
    bg: "linear-gradient(135deg, #9c2b27 0%, #731d1a 100%)",
    spineColor: "#6e1c19",
    textColor: "#ffffff",
    image: ""
  }
];

let activeIndex = 2; // الكتاب الأوسط يبدأ معروضاً

const track = document.getElementById("track");
const activeTitleEl = document.getElementById("activeTitle");
const activeAuthorEl = document.getElementById("activeAuthor");

function renderShelf() {
  track.innerHTML = "";
  books.forEach((book, index) => {
    const slot = document.createElement("div");
    slot.className = "book-slot" + (index === activeIndex ? " active" : "");

    const frontStyle = book.image
      ? `background-image: url('${book.image}'); background-color: #111;`
      : `background: ${book.bg}; color: ${book.textColor};`;

    slot.innerHTML = `
      <div class="book-3d">
        <div class="book-face book-front ${book.image ? 'cover-has-image' : ''}" style="${frontStyle}">
          <div class="cover-text-wrap" style="display:flex; flex-direction:column; justify-content:space-between; height:100%;">
            <div class="cover-title">${book.title}</div>
            <div>
              <div class="cover-author">${book.author}</div>
              <div class="cover-pub">${book.publisher || ""}</div>
            </div>
          </div>
        </div>
        <div class="book-face book-back"></div>
        <div class="book-face book-spine" style="background: ${book.spineColor}; color: ${book.textColor};">
          <span class="book-spine-text">${book.title}</span>
        </div>
        <div class="book-face book-pages"></div>
      </div>
    `;

    slot.addEventListener("click", () => {
      activeIndex = index;
      updateActiveBook();
    });

    track.appendChild(slot);
  });

  updateActiveInfo();
}

function updateActiveBook() {
  const slots = track.querySelectorAll(".book-slot");
  slots.forEach((slot, idx) => {
    slot.classList.toggle("active", idx === activeIndex);
  });
  updateActiveInfo();
}

function updateActiveInfo() {
  const current = books[activeIndex];
  activeTitleEl.textContent = current.title;
  activeAuthorEl.textContent = current.author + (current.publisher ? ` — ${current.publisher}` : "");
}

function goNext() {
  activeIndex = (activeIndex + 1) % books.length;
  updateActiveBook();
}

function goPrev() {
  activeIndex = (activeIndex - 1 + books.length) % books.length;
  updateActiveBook();
}

document.getElementById("nextBtn").addEventListener("click", goNext);
document.getElementById("prevBtn").addEventListener("click", goPrev);

// دعم لوحة المفاتيح
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") goNext();
  if (e.key === "ArrowRight") goPrev();
});

// دعم السحب باللمس أو الماوس
const viewport = document.getElementById("viewport");
let startX = 0;

viewport.addEventListener("pointerdown", (e) => {
  startX = e.clientX;
});

viewport.addEventListener("pointerup", (e) => {
  const diff = e.clientX - startX;
  if (Math.abs(diff) > 45) {
    if (diff > 0) goPrev();
    else goNext();
  }
});

// نافذة رفع الصور وإضافة الكتب
const modalBackdrop = document.getElementById("modalBackdrop");
const uploadList = document.getElementById("uploadList");

function renderUploadList() {
  uploadList.innerHTML = "";
  books.forEach((book, idx) => {
    const row = document.createElement("div");
    row.className = "upload-row";
    row.innerHTML = `<span>${book.title}</span>`;
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        books[idx].image = ev.target.result;
        renderShelf();
      };
      reader.readAsDataURL(file);
    });
    row.appendChild(fileInput);
    uploadList.appendChild(row);
  });
}

document.getElementById("openModalBtn").addEventListener("click", () => {
  renderUploadList();
  modalBackdrop.classList.add("open");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  modalBackdrop.classList.remove("open");
});

document.getElementById("addBookBtn").addEventListener("click", () => {
  const title = document.getElementById("newTitle").value.trim();
  const author = document.getElementById("newAuthor").value.trim() || "مؤلف غير محدد";
  const color = document.getElementById("newColor").value;
  if (!title) return;
  books.push({
    title,
    author,
    publisher: "",
    bg: color,
    spineColor: color,
    textColor: "#ffffff",
    image: ""
  });
  activeIndex = books.length - 1;
  document.getElementById("newTitle").value = "";
  document.getElementById("newAuthor").value = "";
  renderShelf();
  renderUploadList();
});

// التشغيل الأولي
renderShelf();
