# Aplikasi Daftar Kegiatan Interaktif — Tugas 3 & Tugas 4 (React)

- **Mata Kuliah:** WAD03 · Web Application Development (Pertemuan 5 & 6)
- **Nama:** Vincentius Evan Adibrata
- **NIM:** 26120300007

## Ringkasan Proyek

Aplikasi *single-page application* (SPA) daftar kegiatan interaktif berbasis **React 19**, **React Router 7**, dan **Vite 8**. Proyek ini dibangun pada **Tugas 3** (manajemen state komponen & `localStorage`) dan dilanjutkan pada **Tugas 4** dengan penambahan routing multi-halaman, validasi form berlapis yang aksesibel, serta pengambilan data dari REST API publik lengkap dengan status `loading`, `error`, dan pembatalan request (`AbortController`).

> **Catatan Tag Rilis:** Kondisi akhir pengumpulan Tugas 3 ditandai pada Git tag `tugas-3` (`7437b60`).

## Peta Rute Halaman (Tugas 4)

| Path URL | Komponen Halaman | Deskripsi |
|---|---|---|
| `/` | `HomePage` | Halaman utama tambah & daftar kegiatan. Filter (`all`, `active`, `completed`) disinkronkan ke query string (`?filter=...`). |
| `/todos/:id` | `TodoDetailPage` | Halaman detail kegiatan berdasarkan parameter URL (`useParams()`), dilengkapi formulir ubah detail & catatan tervalidasi. |
| `/inspirasi` | `ApiInspirationPage` | Mengambil inspirasi kegiatan dari API publik `jsonplaceholder.typicode.com/todos` dengan 3 status (`loading`, `error`, `success`), `AbortController`, dan fitur impor 1 klik ke daftar lokal. |
| `*` | `NotFoundPage` | Halaman **404** untuk menangani alamat URL yang tidak dikenal beserta tautan `<Link>` kembali ke beranda. |

## Fitur Utama

1. **Routing Sisi Client (`react-router-dom`):** Navigasi antarhalaman tanpa reload menggunakan `<NavLink>` dan `<Link>`, parameter dinamis `useParams()`, query string `useSearchParams()`, serta halaman 404 (`path="*"`).
2. **Validasi Form Berlapis & Aksesibel:**
   - Judul kegiatan wajib diisi dan panjang 3–100 karakter.
   - Tingkat prioritas (`rendah`, `sedang`, `tinggi`) dan validasi tanggal tenggat opsional.
   - Validasi format email kolaborator (`/^\S+@\S+\.\S+$/`) dan batas catatan 300 karakter.
   - Setiap field terhubung dengan `<label htmlFor>`, atribut `aria-invalid`, `aria-describedby`, dan pesan galat spesifik ber-`role="alert"` tepat di bawah field terkait.
3. **Integrasi API Publik & Penanganan Galat:**
   - Memeriksa `res.ok` sebelum `res.json()` dan memvalidasi bentuk array respons.
   - Menangani tiga keadaan (`loading`, `error`, `success`) beserta tombol **Coba Lagi**.
   - Membatalkan request usang saat pindah kategori atau *unmount* menggunakan `AbortController`.
4. **Manajemen State & `localStorage` (Tugas 3):** Pembaruan state *immutable*, `key` unik `crypto.randomUUID()`, data turunan dihitung saat render, dan persistensi otomatis di `localStorage` (`key: 'todos'`).

## Struktur Komponen dan Halaman

```text
App (BrowserRouter -> Routes, state utama: items + sinkronisasi localStorage)
├── HomePage (/)               query string: ?filter=... | data turunan: itemTersaring, ringkasan
│   ├── TodoForm               state lokal: teks, prioritas, tenggat, emailKolaborator, errors
│   ├── FilterBar              props: filter, onChange, ringkasan
│   └── TodoList               props: items, filter, onToggle, onUbah, onHapus
│       └── TodoItem           state lokal: sedangUbah, teksUbah, pesanError | Link ke /todos/:id
├── TodoDetailPage (/todos/:id) useParams() -> DetailEditForm tervalidasi
├── ApiInspirationPage (/inspirasi) state: sumberId, dataApi, status (loading|error|success), pesanGalat
└── NotFoundPage (*)           halaman 404 dengan Link kembali ke /
```

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Pemeriksaan kualitas kode dan build produksi:

```bash
npm run lint
npm run build
```
