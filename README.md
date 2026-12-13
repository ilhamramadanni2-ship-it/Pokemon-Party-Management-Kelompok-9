<div align="center">

# CREATURE PARTY MANAGEMENT SYSTEM (C++)

*Tugas Besar Struktur Data — Implementasi Manual **Doubly Linked List**, **Multi Linked List**, dan **Singly Linked List** dalam bahasa **C++** (tanpa container STL) untuk manajemen Party, Skills/Moves, dan PC Box / Reserve Vault.*

![Primary Language: C++](https://img.shields.io/badge/Bahasa%20Utama-C%2B%2B11%2B-00599C?style=flat-square&logo=cplusplus)
![Data Structures](https://img.shields.io/badge/ADT-DLL%20%7C%20MLL%20%7C%20SLL-f59e0b?style=flat-square)
![No STL Containers](https://img.shields.io/badge/Container%20STL-Tanpa%20STL%20(Manual%20Pointer)-10b981?style=flat-square)
![GUI](https://img.shields.io/badge/Antarmuka-Console%20CLI%20%2B%20Win32%20HTTP%20GUI-0ea5e9?style=flat-square)
![Platform](https://img.shields.io/badge/Platform-Windows-0078D6?style=flat-square)

<br>

<img src="gui/assets/lobby_bg.jpg" alt="Mythic Creature Arena Lobby Preview" width="760">

</div>

---

## 🎯 Esensi Tugas & Bahasa Pemrograman Utama

Program ini berfokus pada **manajemen struktur data dinamis di bahasa C++** sebagai inti utama Tugas Besar mata kuliah **Struktur Data**.  
Seluruh penyimpanan memori, penyisipan node, penghapusan, pertukaran posisi slot (`swapNodes`), pengurutan level, relasi induk-anak, hingga dealokasi memori **dibangun manual di C++ menggunakan `struct` dan `pointer`**, tanpa menggunakan container STL (`std::vector`, `std::list`, `std::map`, `std::queue`, atau `std::stack`).

Terdapat dua antarmuka yang langsung memanggil modul struktur data C++ yang sama:
1. **Mode Console CLI (`main.cpp` → `pokemon.exe`)** — antarmuka terminal klasik sesuai menu teks Tugas Besar (`1–8` & `0`).
2. **Mode GUI Lobby Interaktif (`gui_server.cpp` → `pokemon_gui.exe`)** — server HTTP lokal berbasis Win32 + Winsock2 C++ (`127.0.0.1:8765`) yang mengekspos operasi DLL, MLL, dan SLL ke tampilan **Mythic Creature Arena — Celestial Edition** (`gui/`).

---

## 🧱 Arsitektur Struktur Data Inti (C++ Manual)

Seluruh struktur data dipisahkan menjadi tiga ADT modular sesuai ketentuan tugas:

| Domain Mekanik | Struktur Data | File C++ | Batas & Peran Utama |
| :--- | :--- | :--- | :--- |
| **Party Aktif** | **Doubly Linked List (DLL)** | [`types.h`](types.h), [`dll.h`](dll.h), [`dll.cpp`](dll.cpp) | Menyimpan slot `1..6` (`MAX_PARTY = 6`) via pointer `head`, `tail`, `next`, dan `prev`. Mendukung sisip awal/akhir, hapus awal/tengah/akhir, ambil per slot, pengurutan level, serta pertukaran slot langsung berbasis manipulasi pointer (`swapNodes`). |
| **Relasi Makhluk ↔ Moves / Skills** | **Multi Linked List (MLL 1-to-N)** | [`types.h`](types.h), [`mll.h`](mll.h), [`mll.cpp`](mll.cpp) | Setiap node induk (`NodePokemon`) memiliki anak Singly Linked List (`headMove` → `NodeMove*`, batas `MAX_MOVES = 4`). Menghapus makhluk (`dealokasiPokemon`) otomatis membebaskan seluruh node move anaknya (`clearMoves`) agar bebas memory leak. |
| **PC Box / Reserve Vault** | **Singly Linked List (SLL)** | [`types.h`](types.h), [`sll.h`](sll.h), [`sll.cpp`](sll.cpp) | Menyimpan makhluk cadangan tanpa batas kapasitas tetap ketika Party sudah penuh (`6/6`) maupun saat melakukan transfer dua arah **Deposit** (Party → Box) dan **Withdraw** (Box → Party). |

### Daftar Subprogram & Kompleksitas Dasar
- **[`dll.cpp`](dll.cpp):** `initParty`, `insertFirst`, `insertLast`, `deleteFirst`, `deleteLast`, `deleteAfter`, `swapNodes` *(menukar pointer node bersebelahan maupun berjauhan dengan update `head`/`tail`)*, `getNodeBySlot`, `detachFromParty`, `cleanupParty`.
- **[`mll.cpp`](mll.cpp):** `createNodeMove`, `createNodePokemon`, `clearMoves`, `dealokasiPokemon`, `insertMove` *(validasi batas 4 & ID/Nama unik per makhluk)*, `deleteMove`, `printMoves`.
- **[`sll.cpp`](sll.cpp):** `initPCBox`, `insertLastPCBox`, `countPCBox`, `detachFromPCBox`, `cleanupPCBox`, `printPCBox`.

---

## ⚙️ Fitur Manajemen Party (Console & GUI)

Seluruh fitur utama manajemen Party berjalan di atas memori struktur data C++ di backend:

1. **Tambah Makhluk ke Party (`insertFirst` / `insertLast`)**
   - Validasi keunikan ID (`1–9999`) di seluruh Party dan PC Box / Reserve Vault (`isPokemonIdExists`).
   - Penambahan opsional move awal (`0–4` skills).
   - Jika Party sudah mencapai `6/6` (`MAX_PARTY`), pengguna ditawarkan mengirim makhluk baru ke **PC Box / Reserve Vault** (`insertLastPCBox`).
2. **Lihat Party & Detail Moves**
   - Traversal DLL dari `head` ke `tail` (Slot 1 sebagai *Lead Partner* tampil langsung di panggung utama Lobby GUI) beserta daftar anak MLL (`moves`).
3. **Cari Makhluk (`GET /api/search` & Menu `3`)**
   - Pencarian *case-insensitive* (menggunakan helper manual `toLowerStr`) berdasarkan **ID**, **Nama**, maupun **Elemen/Tipe**.
4. **Tukar Posisi Slot (`swapNodes`) & Set Lead**
   - Menukar dua posisi slot di DLL lewat pemindahan pointer (`POST /api/party/swap` & Menu `4`), termasuk fitur *Set Lead* ke Slot 1.
5. **Hapus / Release Makhluk (`detachFromParty` + `dealokasiPokemon`)**
   - Melepas node dari DLL dan membebaskan seluruh anak `NodeMove` sebelum menghapus induk.
6. **Kelola Moves / Skills (`insertMove` & `deleteMove`)**
   - Menambah hingga 4 jurus (`idMove`, `namaMove`, `tipeMove`, `power`, `pp`) atau menghapus jurus tertentu berdasarkan `idMove`.
7. **Urutkan Party Berdasarkan Level (`POST /api/party/sort` & Menu `7`)**
   - Mengurutkan DLL secara *Ascending* maupun *Descending* dengan menukar node secara langsung via `swapNodes`.
8. **Transfer Dua Arah PC Box / Reserve Vault (`Deposit` & `Withdraw`)**
   - Memindahkan node utuh beserta anak MLL-nya antara DLL (`g_party`) dan SLL (`g_box`) tanpa kehilangan daftar moves.
9. **Level Up & Evolusi Visual Kelipatan 10 (`POST /api/party/levelup`)**
   - Pada GUI, menaikkan level (`1–100`) memicu transformasi wujud 3D bertahap tiap kelipatan 10 level (**Lv.1**, **10**, **20**, ..., **100** — 11 wujud per jalur).

### Data Awal Bawaan (`initDummyData`)
Saat aplikasi dijalankan, sistem otomatis mengisi data awal berikut ke dalam DLL & SLL:
- **Party (`3/6`):**
  - **Slot 1 (Lead):** `#1 Naga Emas` — `Fire/Dragon`, `Lv.12`, `HP 35/35` *(Moves: Solar Fang, Golden Breath, Sun Halo)*
  - **Slot 2:** `#2 Rubah Ekor Sembilan` — `Ice/Cosmic`, `Lv.9`, `HP 28/28` *(Moves: Frost Veil, Astral Tails, Starlight Dash)*
  - **Slot 3:** `#5 Phoenix Hijau Emas` — `Flying/Grass`, `Lv.7`, `HP 25/25` *(Moves: Jade Plume, Emerald Gust, Sunburst Wing)*
- **Reserve Vault / PC Box (`1`):**
  - `#6 Qilin Putih Emas` — `Light/Fairy`, `Lv.15`, `HP 42/42` *(Moves: Pearl Hoof, Celestial Bell)*

---

## 🎮 Antarmuka GUI & Aset Multimedia

Pada mode GUI (`pokemon_gui.exe`), pengguna disambut alur tiga layar bergaya **Mythic Creature Arena — Celestial Edition**:

1. **Start / Loading Screen (`start_bg.jpg`):** Taman danau surgawi beserta keenam makhluk mitologi dan tombol **`★ START ★`** untuk masuk ke lobi serta memutar musik latar energik.
2. **Lobby Screen (`lobby_bg.jpg`):** Panggung pantulan air di langit dengan karakter Avatar 3D + Partner Lead Slot 1 dalam render **WebGL 3D Sculpted Relief** *(dapat diputar dengan drag mouse)*. Hanya tombol **Creature Management** (ikon emblem emas di sisi kanan) serta tombol kontrol **SFX** & **BGM** di kanan atas yang interaktif; elemen HUD dekoratif lainnya bersifat visual.
3. **Panel Creature Management:** Panel manajemen lengkap dengan 4 tab (**Party**, **+ Tambah Makhluk**, **Kelola Skills**, **Reserve Vault**), slider level `1–100` (*live preview* 3D tiap tahap evolusi), dan tombol **`🔊 Dengar Suara`**.

| Makhluk Mitologi (`gui/assets/sprites/evo/`) | Elemen Utama | File Suara (`gui/assets/cries/`) |
| :--- | :--- | :--- |
| **Naga Emas** (`naga-emas-0..10.png`) | `Fire/Dragon` | [`fire.wav`](gui/assets/cries/fire.wav) *(Auman Naga)* |
| **Naga Ular Abu Emas** (`naga-abu-0..10.png`) | `Dragon/Dark` | [`dark.wav`](gui/assets/cries/dark.wav) *(Desisan Ular & Geraman)* |
| **Kucing Mitologi** (`kucing-mitologi-0..10.png`) | `Electric/Light` | [`electric.wav`](gui/assets/cries/electric.wav) *(Suara Kucing)* |
| **Rubah Ekor Sembilan** (`rubah-sembilan-0..10.png`) | `Ice/Cosmic` | [`ice.wav`](gui/assets/cries/ice.wav) *(Gonggongan Rubah)* |
| **Phoenix Hijau Emas** (`phoenix-hijau-0..10.png`) | `Flying/Grass` | [`flying.wav`](gui/assets/cries/flying.wav) *(Pekikan Elang/Phoenix)* |
| **Qilin Putih Emas** (`qilin-putih-0..10.png`) | `Light/Fairy` | [`light.wav`](gui/assets/cries/light.wav) *(Ringkikan & Lonceng Cahaya)* |

---

## 🚀 Cara Menjalankan & Kompilasi C++

### Menjalankan Executable yang Tersedia (Windows)
- **Mode GUI Lobby (Rekomendasi):** Jalankan `.\pokemon_gui.exe` (server lokal aktif di `http://127.0.0.1:8765`, biarkan jendela terminal tetap terbuka selama GUI dipakai).
- **Mode GUI Tanpa Auto-Open Browser:** `.\pokemon_gui.exe --no-open`
- **Mode Console CLI (Terminal Murni):** `.\pokemon.exe`

### Kompilasi Manual dari Source Code C++ (MinGW-w64 / MSYS2 g++)
```powershell
# 1. Kompilasi Mode Console CLI (murni terminal C++)
g++ -std=c++11 -static -Wall -Wextra -pedantic main.cpp dll.cpp mll.cpp sll.cpp -o pokemon.exe

# 2. Kompilasi Mode GUI + Backend HTTP C++ (Winsock2 & Win32)
g++ -std=c++11 -static -Wall -Wextra -pedantic gui_server.cpp dll.cpp mll.cpp sll.cpp -lws2_32 -lshell32 -o pokemon_gui.exe
```

---

## 🏗️ Diagram Arsitektur & Endpoint API C++

```text
+----------------------------------------------------------------------+
|                CORE STRUKTUR DATA C++ (Tanpa STL Container)          |
|   types.h   -> struct Move, NodeMove, Pokemon, NodePokemon,          |
|                Party (DLL), PCBox (SLL)                              |
|   dll.*     -> Doubly Linked List (Party Slot 1..6)                  |
|   mll.*     -> Multi Linked List (NodePokemon -> NodeMove SLL 0..4)  |
|   sll.*     -> Singly Linked List (Reserve Vault / PC Box)           |
+----------------------------+----------------------+------------------+
                             ^                      ^
                             |                      |
        +--------------------+----+        +--------+------------------------+
        |  CONSOLE CLI (main.cpp) |        |  HTTP SERVER C++ (gui_server)   |
        |  Menu Teks 1-8 & 0      |        |  127.0.0.1:8765 (Winsock2)      |
        +-------------------------+        +--------+------------------------+
                                                    | HTTP JSON + Static Assets
                                                    v
                                           +--------+------------------------+
                                           |   FRONTEND GUI (gui/)           |
                                           |   Start -> Lobby -> Management  |
                                           +---------------------------------+
```

**Endpoint API Backend C++ (`gui_server.cpp`):**
- `GET /api/state` — mengambil snapshot penuh DLL Party dan SLL PC Box dalam JSON manual (`serializeFullState`).
- `GET /api/search?q=...` — mencari makhluk di DLL berdasarkan ID, Nama, atau Tipe.
- `POST /api/party/add` · `/api/party/delete` · `/api/party/swap` · `/api/party/sort` · `/api/party/levelup`
- `POST /api/moves/add` · `/api/moves/delete`
- `POST /api/pcbox/deposit` · `/api/pcbox/withdraw`

---

## 📁 Struktur Direktori

```text
TUBES STRUKDAT/
├── types.h                 # Struct inti & konstanta MAX_PARTY = 6, MAX_MOVES = 4
├── dll.h / dll.cpp         # Doubly Linked List (Party)
├── mll.h / mll.cpp         # Multi Linked List (Makhluk -> Moves/Skills)
├── sll.h / sll.cpp         # Singly Linked List (PC Box / Reserve Vault)
├── main.cpp                # Aplikasi Console C++ (Menu Tugas Besar)
├── gui_server.cpp          # Server HTTP Winsock2 C++ + Static File & JSON API
├── pokemon.exe             # Hasil kompilasi Console C++
├── pokemon_gui.exe         # Hasil kompilasi GUI Backend C++
├── gui/
│   ├── index.html          # Start Screen, Lobby Screen, Modal Creature Management
│   ├── style.css           # Tema Deep Navy, Champagne Gold & Efek Partikel
│   ├── app.js              # WebGL 3D Relief, Audio Controller, Integrasi API C++
│   └── assets/
│       ├── bgm.ogg         # Musik latar energik (CC BY 4.0)
│       ├── start_bg.jpg    # Ilustrasi Start Screen Mythic Creature Arena
│       ├── lobby_bg.jpg    # Latar panggung langit & kolam refleksi Lobby
│       ├── trainer_avatar.jpg # Potret profil kanan atas / kiri atas
│       ├── cries/          # 6 efek suara makhluk jernih (.wav) + suara elemen lain
│       └── sprites/
│           ├── trainer.png # Avatar 3D di panggung Lobby
│           └── evo/        # 66 render 3D evolusi (6 karakter × 11 wujud Lv.1–100)
└── README.md
```

---

## 👥 Anggota Tim

| No | Nama | NIM |
| :---: | :--- | :--- |
| 1 | **Raisya Valinda Febriani** | `109102500019` |
| 2 | **Ilham Ramadanni** | `109102500021` |
| 3 | **Yumna Dhiyaul Auliyah** | `109102500034` |

Dibuat untuk mata kuliah **Struktur Data**, semester ganjil 2026/2027.

---

## 📄 Kredit & Lisensi Aset

- **Musik Latar Energik (`gui/assets/bgm.ogg`):** *Modern action soundtrack* oleh **Jaime Altozano** (`jaimealtozano.com`), lisensi **Creative Commons Attribution 4.0 (CC BY 4.0)** via Wikimedia Commons.
- **Efek Suara Makhluk (`gui/assets/cries/`):** Rekaman suara hewan/alam bebas hak cipta (**CC0 / Public Domain / CC-BY**) dari Wikimedia Commons (`Koopzilla`, `Lion_roar`, `Red fox`, `Domestic cat`, `Screaming Hawk`, `Mares-Prefer-the-Voices-of-Highly-Fertile-Stallions`) dan *CC0 Public Domain SFX* (`gh_hiss1`, `light_bell1`).
- **Aset Visual (`gui/assets/`):** Ilustrasi dan render 3D orisinal khusus untuk proyek tugas besar ini.
