# Tugas 3 — Aplikasi Daftar Kegiatan Interaktif (React)

- **Mata Kuliah:** WAD03 · Web Application Development (Pertemuan 5)
- **Nama:** Vincentius Evan Adibrata
- **NIM:** 26120300007

## Ringkasan Proyek

Aplikasi daftar kegiatan (*to-do list*) interaktif yang dibangun menggunakan **React** dan **Vite** dengan fokus pada pemecahan antarmuka menjadi beberapa komponen, manajemen state secara *immutable*, pemisahan `state` lokal vs *lifted state*, serta penyimpanan permanen di `localStorage`.

## Fitur Utama

1. **Tambah kegiatan** — Input terkontrol (*controlled input*) dengan validasi agar kegiatan kosong tidak tersimpan.
2. **Ubah kegiatan** — Mode edit *inline* pada tiap item, mendukung tombol **Simpan**, **Batal**, serta tombol keyboard `Enter` dan `Escape`.
3. **Hapus kegiatan** — Menghapus item berdasarkan `id` unik memakai `.filter()`.
4. **Tandai selesai** — Toggle status selesai/aktif lewat checkbox dengan pembaruan *immutable* memakai `.map()`.
5. **Filter daftar** — Menyaring tampilan berdasarkan **Semua**, **Aktif**, dan **Selesai**, disertai ringkasan jumlah kegiatan.
6. **Penyimpanan `localStorage`** — Data dimuat sekali pada inisialisasi state (*lazy initializer*) dan disinkronkan otomatis setiap kali `items` berubah lewat `useEffect`.

## Diagram Pohon Komponen

```text
App                        state: items, filter | efek: sinkron localStorage
├── TodoForm               state lokal: teks, pesanError
│                          props: onTambah
├── FilterBar              state lokal: -
│                          props: filter, onChange, ringkasan
└── TodoList               state lokal: -
    │                      props: items (tersaring), filter, onToggle, onUbah, onHapus
    └── TodoItem           state lokal: sedangUbah, teksUbah, pesanError
                           props: item, onToggle, onUbah, onHapus
```

## Alur State dan Props

- **Single Source of Truth (`App`):** State `items` dan `filter` dinaikkan (*lifted state up*) ke `App` karena dibutuhkan bersama oleh `TodoForm`, `FilterBar`, dan `TodoList`.
- **Data Turunan saat Render:** Daftar `itemTersaring` dan objek `ringkasan` (`semua`, `aktif`, `selesai`) dihitung langsung saat proses render dari `items` dan `filter`, tidak disimpan di `useState` terpisah agar selalu sinkron.
- **State Lokal per Komponen:**
  - `TodoForm` menyimpan `teks` dan `pesanError` karena hanya dipakai sebelum pengguna menekan **Tambah**.
  - `TodoItem` menyimpan `sedangUbah`, `teksUbah`, dan `pesanError` karena status mode edit hanya berlaku untuk satu baris item tersebut.
- **Aliran Data Satu Arah:** Data turun dari induk ke anak melalui `props`, sedangkan perubahan data naik kembali ke `App` melalui fungsi callback (`onTambah`, `onChange`, `onToggle`, `onUbah`, `onHapus`).
- **Aturan State React:**
  - Tidak pernah memutasi state secara langsung (memakai spread `[...prevItems, itemBaru]`, `.map()`, dan `.filter()`).
  - Setiap elemen daftar memakai `key={item.id}` yang unik (`crypto.randomUUID()`), bukan indeks array.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Untuk memeriksa linter dan build produksi:

```bash
npm run lint
npm run build
```
