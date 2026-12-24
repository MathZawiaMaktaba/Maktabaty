:root {
  --bg-color: #0e1015;
  --surface-color: #171a21;
  --text-main: #f4f4f6;
  --text-muted: #9ba1b0;
  --accent: #d4a373;
  --book-w: 220px;
  --book-h: 310px;
  --spine-w: 44px;
  --gap: 18px;
}

@media (max-width: 600px) {
  :root {
    --book-w: 170px;
    --book-h: 245px;
    --spine-w: 36px;
    --gap: 10px;
  }
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
  background: radial-gradient(circle at top center, #1b1f29 0%, var(--bg-color) 70%);
  color: var(--text-main);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  overflow-x: hidden;
  padding: 24px 16px;
}

header {
  text-align: center;
  margin-bottom: 10px;
}

header h1 {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}

header p {
  font-size: 0.9rem;
  color: var(--text-muted);
}

/* منطقة الرف ثلاثي الأبعاد */
.shelf-viewport {
  width: 100%;
  max-width: 1100px;
  height: calc(var(--book-h) + 110px);
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1600px;
  position: relative;
  user-select: none;
  touch-action: pan-y;
}

.bookshelf-track {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  transform-style: preserve-3d;
  position: relative;
  padding: 20px 0;
}

/* خشبة الرف */
.shelf-ledge {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  width: 88%;
  max-width: 900px;
  height: 14px;
  background: linear-gradient(180deg, #2b2f3a 0%, #15171d 100%);
  border-radius: 4px;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  z-index: -1;
}

/* حاوية الكتاب الواحد */
.book-slot {
  width: var(--spine-w);
  height: var(--book-h);
  position: relative;
  transform-style: preserve-3d;
  transition: width 0.65s cubic-bezier(0.22, 1, 0.36, 1), margin 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: pointer;
}

.book-slot.active {
  width: var(--book-w);
  margin: 0 18px;
  z-index: 10;
}

/* المجسم ثلاثي الأبعاد للكتاب */
.book-3d {
  width: var(--book-w);
  height: var(--book-h);
  position: absolute;
  top: 0;
  left: 50%;
  transform-style: preserve-3d;
  /* الحالة المصطفة: يلتف الكتاب 90 درجة ليظهر الكعب فقط */
  transform: translateX(-50%) rotateY(90deg);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

/* الحالة النشطة في المنتصف: 0 درجة ليظهر الغلاف الأمامي بوضوح تام */
.book-slot.active .book-3d {
  transform: translateX(-50%) translateZ(40px) rotateY(0deg);
}

.book-face {
  position: absolute;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 3px;
  overflow: hidden;
}

/* الغلاف الأمامي (يظهر عند 0 درجة فقط) */
.book-front {
  width: var(--book-w);
  height: var(--book-h);
  transform: translateZ(calc(var(--spine-w) / 2));
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px 16px;
  text-align: center;
  background-size: cover;
  background-position: center;
  border-right: 2px solid rgba(255, 255, 255, 0.15);
}

/* الغلاف الخلفي */
.book-back {
  width: var(--book-w);
  height: var(--book-h);
  transform: rotateY(180deg) translateZ(calc(var(--spine-w) / 2));
  background: #14161c;
}

/* كعب الكتاب (يظهر عندما يكون الكتاب ملتفاً 90 درجة) */
.book-spine {
  width: var(--spine-w);
  height: var(--book-h);
  left: calc((var(--book-w) - var(--spine-w)) / 2);
  transform: rotateY(-90deg) translateZ(calc(var(--book-w) / 2));
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset -4px 0 10px rgba(0, 0, 0, 0.35), inset 3px 0 6px rgba(255, 255, 255, 0.12);
  padding: 12px 4px;
}

.book-spine-text {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-height: calc(var(--book-h) - 24px);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
}

/* حافة الصفحات */
.book-pages {
  width: calc(var(--spine-w) - 2px);
  height: calc(var(--book-h) - 6px);
  top: 3px;
  left: calc((var(--book-w) - var(--spine-w)) / 2);
  transform: rotateY(90deg) translateZ(calc(var(--book-w) / 2 - 2px));
  background: repeating-linear-gradient(
    to right,
    #ece8df,
    #ece8df 2px,
    #d8d2c5 3px
  );
}

/* تصميم الغلاف الافتراضي (قبل رفع الصورة) */
.cover-title {
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1.4;
  margin-top: 12px;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}

.cover-author {
  font-size: 0.85rem;
  font-weight: 600;
  opacity: 0.92;
  margin-bottom: 6px;
}

.cover-pub {
  font-size: 0.72rem;
  opacity: 0.8;
  border-top: 1px solid currentColor;
  padding-top: 8px;
  margin-top: 8px;
}

.cover-has-image .cover-text-wrap {
  display: none;
}

/* معلومات الكتاب النشط وأزرار التحكم */
.info-panel {
  text-align: center;
  max-width: 520px;
  min-height: 60px;
  margin: 4px auto 14px;
}

.info-panel h2 {
  font-size: 1.2rem;
  color: var(--accent);
  margin-bottom: 4px;
}

.info-panel p {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

button {
  background: var(--surface-color);
  color: var(--text-main);
  border: 1px solid rgba(255, 255, 255, 0.14);
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.25s ease;
}

button:hover {
  background: #232833;
  border-color: var(--accent);
}

button.primary {
  background: var(--accent);
  color: #111318;
  border-color: var(--accent);
  font-weight: 700;
}

button.primary:hover {
  opacity: 0.9;
}

/* نافذة رفع الصور */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.78);
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 16px;
}

.modal-backdrop.open {
  display: flex;
}

.modal {
  background: var(--surface-color);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  width: 100%;
  max-width: 500px;
  max-height: 85vh;
  overflow-y: auto;
  padding: 20px;
}

.modal h3 {
  margin-bottom: 14px;
  font-size: 1.15rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.upload-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: #101218;
  padding: 10px 12px;
  border-radius: 10px;
  margin-bottom: 10px;
}

.upload-row span {
  font-size: 0.88rem;
  flex: 1;
}

.upload-row input[type="file"] {
  max-width: 190px;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.add-book-form {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.add-book-form input {
  background: #101218;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: var(--text-main);
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 0.88rem;
}
