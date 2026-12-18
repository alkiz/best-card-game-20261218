# best-card-game-20261218

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/alkiz/best-card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/alkiz/best-card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Duel Kartu Senja** — game adu kartu satu file melawan Sang Penjaga Senja, berlatar langit jingga warung kopi. Kamu dan lawan masing-masing memegang 5 kartu (2 sampai As, empat suit ♠♥♦♣). Tiap ronde kamu memainkan satu kartu dari tanganmu, lawan membalas, dan kartu yang lebih tinggi memenangkan ronde; seri berarti tidak ada poin. Match berjalan 5 ronde: menangkan ronde terbanyak untuk menang, tapi jaga 3 nyawamu — setiap ronde yang kalah mengurangi satu nyawa, dan nyawa habis berarti kalah seketika. Lawan AI menyimpan kartu tertingginya untuk ronde-ronde akhir, jadi jangan habiskan kartu besarmu terlalu awal.

## Fitur

- Satu file HTML tanpa library dan tanpa jaringan — buka dan main.
- Lawan AI dengan strategi sederhana: acak di awal, kartu tertinggi disimpan untuk penutup.
- Skor ronde, sisa nyawa, dan log hasil selalu terlihat di meja 1060×760 tanpa scroll.
- Seed deterministik (`?seed=`) dan mode screenshot (`?shot=start|play|end`) untuk pengujian.

## Cara main

1. Klik **Mulai Duel** di layar judul.
2. Klik kartu di tanganmu (bagian bawah layar) untuk memainkannya, atau tekan tombol angka **1–5**.
3. Kartu lawan terbuka di tengah meja; hasil ronde tampil di log, skor dan nyawa terbarui di bilah atas.
4. Setelah 5 ronde (atau nyawa habis), layar hasil menunjukkan menang/seri/kalah — klik **Main Lagi** untuk match baru.

## Run it

Buka langsung di browser:

```sh
open game/index.html
```

Atau jalankan titik masuk entrinya (menyalin game + screenshot ke folder output dan menulis dossier):

```sh
node main.ts
```

Mode screenshot deterministik juga didukung lewat query: `game/index.html?shot=start`, `?shot=play`, `?shot=end`, dengan `&seed=123` untuk acakan yang sama setiap kali.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1skn9zwy&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
