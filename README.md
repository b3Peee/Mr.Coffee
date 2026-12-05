# ☕ Mr.Coffee — Web Application & UI/UX Design

> *"Where Every Cup Tells a Story"*

**Mr.Coffee** adalah aplikasi web interaktif untuk kedai kopi modern yang dirancang dan dikembangkan sebagai proyek **Human-Computer Interaction (HCI) Lab**. Proyek ini mencakup implementasi frontend berbasis **Vanilla Web (HTML, CSS, JavaScript)**, file desain antarmuka **Figma (`.fig`)**, serta dokumen spesifikasi UI/UX lengkap (`.pdf`).

---

## 👤 Identitas Pengembang
* **Nama:** Andrew Benjamin Pugar
* **NIM:** 2802487951
* **Mata Kuliah:** Human-Computer Interaction (HCI) Lab

---

## ✨ Halaman & Fitur Utama

### 1. Home (`index.html`)
* **Hero Banner:** Tampilan utama penuh (*full-width*) dengan tagline *"Where Every Cup Tells a Story"* dan tombol aksi cepat **Order Now**.
* **Our Story:** Ringkasan kisah berdirinya Mr.Coffee pada April 2021 sebagai ruang berkumpul dan bercerita yang hangat.
* **Our Special Coffee:** Etalase 5 menu kopi unggulan (*Iced Latte*, *Cappuccino*, *Americano*, *Caramel Latte*, *Choco Frappe*) lengkap dengan gambar, deskripsi singkat, dan harga.
* **Benefits & Promo:** Informasi promo diskon 20% (minimal pembelian Rp 100.000 khusus *weekdays*).
* **The Person Behind Mr.Coffee:** Profil singkat pendiri & CEO, **Susanto Liman**.

### 2. Menu (`menu.html` & `menu.js`)
* **Filter Kategori:** Navigasi kategori interaktif untuk **Coffee**, **Non-Coffee**, **Pastries**, dan **Desserts**.
* **Kartu Produk Interaktif:** Setiap item menampilkan foto produk, deskripsi, harga, pengatur jumlah (`+` / `-`), dan tombol **Add to Cart**.
* **Notifikasi & Sinkronisasi Keranjang:** Mengklik **Add to Cart** memunculkan notifikasi konfirmasi di pojok kiri atas sekaligus menambahkan item secara otomatis ke halaman **Order**.

### 3. Order (`order.html` & `order.js`)
* **Customer Information Form:** Formulir pemesanan dengan validasi input (*Order Name*, *E-mail*, *Password*, *Gender*, *Date of Birth*, dan *Address*).
* **Dynamic Item List & Add-Ons:** Daftar pesanan yang tersinkronisasi dari halaman Menu, dilengkapi pilihan *Add-Ons* (**Extra Caramel** Rp 4.000 & **Extra Shot** Rp 10.000).
* **Kalkulasi Harga Otomatis:** Perhitungan total harga *real-time* dengan tombol aksi dinamis (`CART IS EMPTY` saat kosong dan berubah menjadi `PLACE ORDER` saat keranjang terisi).

### 4. Rewards (`rewards.html`)
* **Mr.Coffee Mobile App Showcase:** Banner promosi aplikasi mobile dengan tombol unduhan **Google Play** dan **App Store**.
* **Katalog Promo & Voucher:** 5 penawaran loyalitas pelanggan (*Free Brew Bonus*, *Latte Lover's Treat*, *Pastry Pair-Up*, *Bring a Friend Perk*, dan *Espresso Express Pass*) dengan tombol **CLAIM NOW**.

### 5. About Us (`about.html`)
* **Company Story:** Latar belakang lengkap perjalanan Mr.Coffee sejak berdiri pada April 2021.
* **CEO & Founder Narrative:** Cerita visi desain dan budaya kopi dari Mr. Susanto Liman.
* **Vision & Mission:** Kartu berdampingan (*side-by-side cards*) yang merangkum visi dan misi perusahaan.

---

## 📄 Dokumentasi & Desain UI/UX
* **Dokumentasi Spesifikasi & Preview UI (PDF):** [`DOKUMENTATION HCI LAB - ANDREW BENJAMIN PUGAR - 2802487951.pdf`](./DOKUMENTATION%20HCI%20LAB%20-%20ANDREW%20BENJAMIN%20PUGAR%20-%202802487951.pdf) *(berisi rincian tiap halaman beserta screenshot tampilan)*.
* **File Desain Figma (`.fig`):** Tersedia langsung di repository ini *(atau tempelkan link Figma view-only di sini)*.

---

## 🛠️ Tech Stack & Tools
* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **UI/UX Design & Prototyping:** Figma
* **Documentation:** PDF Specification Document

---

## 🚀 Cara Menjalankan Project

1. **Clone repository ini:**
   ```bash
   git clone https://github.com/b3Peee/Mr.Coffee.git
