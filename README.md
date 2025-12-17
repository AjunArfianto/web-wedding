# Undangan Pernikahan Website

## Cara Menjalankan Website

### Opsi 1: Buka Langsung di Browser
1. Double-click file `index.html`
2. Atau klik kanan → Open with → Browser (Chrome/Firefox/Edge)

### Opsi 2: Menggunakan Live Server (Recommended)
Jika menggunakan VS Code:
1. Install extension "Live Server"
2. Klik kanan pada `index.html`
3. Pilih "Open with Live Server"

### Opsi 3: Menggunakan Python HTTP Server
```bash
python -m http.server 8000
```
Kemudian buka browser: `http://localhost:8000`

### Opsi 4: Menggunakan Node.js HTTP Server
```bash
npx http-server -p 8000
```
Kemudian buka browser: `http://localhost:8000`

## Struktur File
```
├── index.html          # Halaman utama
├── detail.html         # Halaman detail acara
├── gallery.html        # Halaman galeri foto
├── rsvp.html          # Halaman RSVP
└── src/
    ├── app.js         # JavaScript utama (data & logic)
    ├── output.css     # Tailwind CSS compiled
    └── music/          # File musik
```

## Cara Mengubah Data Mempelai
Edit file `src/app.js` pada bagian `weddingData`:
```javascript
const weddingData = {
  bride: {
    name: "Sarah",           // Nama pendek mempelai wanita
    fullName: "Sarah Jennifer", // Nama lengkap
    parents: "Putri dari Bapak Ahmad & Ibu Siti",
    photo: "URL_FOTO"
  },
  groom: {
    name: "John",            // Nama pendek mempelai pria
    fullName: "John Michael",
    parents: "Putra dari Bapak Budi & Ibu Ani",
    photo: "URL_FOTO"
  },
  event: {
    date: "15 Februari 2025",
    city: "Jakarta",
    weddingDate: "2025-02-15T08:00:00+07:00",
    // ... dst
  }
};
```

## Personalisasi Nama Tamu
Tambahkan parameter `?to=NamaTamu` di URL:
- `index.html?to=Budi`
- `index.html?to=Ibu%20Siti` (untuk spasi gunakan %20)

## Troubleshooting

### Website tidak muncul / blank
1. Pastikan file `src/output.css` ada
2. Buka Developer Tools (F12) dan cek Console untuk error
3. Pastikan menggunakan HTTP server (jangan buka file:// langsung)

### CSS tidak ter-load
1. Pastikan path `src/output.css` benar
2. Cek apakah file `src/output.css` ada dan tidak kosong
3. Rebuild CSS jika perlu: `npm run build`

### JavaScript tidak jalan
1. Buka Developer Tools (F12) → Console
2. Cek apakah ada error merah
3. Pastikan file `src/app.js` ada dan bisa diakses

### Mobile menu tidak muncul
- Pastikan lebar layar < 768px
- Cek apakah button dengan id `mobile-toggle` ada
- Buka Developer Tools dan cek Console untuk error

## Catatan Penting
- **JANGAN** buka file HTML langsung dengan double-click jika ada error CORS
- **GUNAKAN** HTTP server untuk testing yang proper
- Pastikan semua path relatif benar (src/output.css, src/app.js, dll)



