# 📓 Catatan Cepat (Notes App)

Aplikasi catatan bergaya Notion/Apple Notes yang ringan — tanpa server,
tanpa database, semua tersimpan di `localStorage` browser. HTML/CSS/JS murni.

## Fitur
- Buat, edit, dan hapus catatan (CRUD penuh)
- Auto-save setiap kali mengetik (tidak ada tombol "Simpan")
- Pencarian instan di judul, isi, dan tag
- Preview isi catatan di daftar sidebar
- Layout 2 kolom responsif (sidebar + editor)

## Cara menjalankan
```bash
open index.html          # macOS
start index.html         # Windows
# atau
python -m http.server 8000
```

## Struktur project
```
day09-notes-app/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Konsep yang dipelajari
- **`localStorage`** sebagai penyimpanan sisi klien (persist antar sesi browser)
- Pola CRUD (Create, Read, Update, Delete) di frontend murni
- `crypto.randomUUID()` untuk ID unik
- Escaping HTML sederhana untuk mencegah masalah saat menampilkan teks user

## ⚠️ Catatan penting
Data tersimpan **hanya di browser kamu** (per-browser, per-device). Kalau
buka di browser lain atau mode incognito, catatan tidak akan muncul. Ini
disengaja untuk latihan — bukan bug.

## Ide pengembangan lanjutan
- Export/import catatan sebagai file `.json` atau `.md`
- Filter berdasarkan tag
- Rich text / markdown preview
- Sinkron ke backend (lanjutan alami dari Hari 12 — Notes API dengan Flask)

---

## 🚀 Cara push project ini ke GitHub (Hari 9)

```bash
cd day09-notes-app
git init
git add .
git commit -m "Day 9: Notes app CRUD dengan localStorage"
git branch -M main
git remote add origin https://github.com/<username-kamu>/notes-app.git
git push -u origin main
```
