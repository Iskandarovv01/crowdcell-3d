# CrowdCell 3D: Tashkent Safety Simulator

CrowdCell 3D - Toshkentdagi stadion, metro, bozor, vokzal, savdo markazi va jamoat maydonlarida olomon oqimini boshqarishga mo'ljallangan 3D browser o'yin-simulyator.

## Kurs ishi bilan bog'liqligi

Loyiha "Uyali avtomatlar asosida olomon xatti-harakatlarini modellashtirish va simulyatsiya qilish dasturini yaratish" mavzusiga mos yozilgan. Har bir odam anonim agent sifatida grid kataklarida harakat qiladi, qo'shni kataklarni tekshiradi, zichlikka qarab sekinlashadi va BFS xaritasi orqali eng yaqin faol chiqishga yo'naladi.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda Vite ko'rsatgan lokal manzilni oching.

## Boshqaruv

- WASD yoki strelkalar: kamera harakati
- Q / E: kamerani aylantirish
- Mouse wheel: zoom
- Left click: katak, agent yoki chiqish bilan interaction
- Space: pause yoki davom ettirish
- R: levelni qayta boshlash
- Tab: heatmapni yoqish yoki o'chirish
- Esc: pause menyu yoki modalni yopish

## Gameplay maqsadi

O'yinchi xavfsizlik operatori sifatida agentlarni E chiqishlarga olib boradi, xavfli zichlikni pasaytiradi, chiqishlarni ochib-yopadi, vaqtinchalik to'siqlar qo'yadi, yo'naltiruvchi belgilar joylashtiradi va ogohlantirish e'loni bilan panic darajasini kamaytiradi.

## Uyali avtomatlar

Ichki model 2D gridga asoslangan. Har bir katak 1 m2 hudud deb olinadi. Katak turi `empty`, `wall`, `entry`, `exit` yoki `barrier` bo'lishi mumkin. Agentlar har simulyatsiya qadamida qo'shni kataklarni tekshiradi va faqat yurish mumkin bo'lgan, band bo'lmagan katakka o'tadi.

## BFS pathfinding

BFS xaritasi barcha faol E chiqishlardan boshlanadi. Devor va barrierlar bloklangan hisoblanadi. Har bir yurish mumkin bo'lgan katakka chiqishgacha masofa yoziladi. Barrier, exit open yoki exit close o'zgarganda BFS qayta hisoblanadi.

## Density formula

Density 3x3 lokal neighborhood bo'yicha hisoblanadi:

```text
density = people_count_in_neighborhood / 9
```

0-0.3 xavfsiz, 0.3-0.7 o'rtacha, 0.7 dan yuqori xavfli zona sifatida ko'rsatiladi.

## ETA formula

```text
ETA = distance_to_exit / speed * density_factor
```

Agar yo'l topilmasa yoki agent tezligi juda past bo'lsa, UI "Yo'l topilmadi" yoki "Hisoblanmoqda" deb ko'rsatadi.

## Scoring

Ball agentlar xavfsiz chiqqanda, o'rtacha tezlik yuqori bo'lganda, panic past bo'lganda va danger zonalar kam bo'lganda oshadi. Stuck agentlar, yuqori panic va xavfli zichlik ballni kamaytiradi.

## 10 level

1. Stadion kirish qismi
2. Metro chiqish yo'lagi
3. Chorsu bozori
4. Humo Arena konserti
5. Savdo markazi evakuatsiyasi
6. Vokzal platformasi
7. Amir Temur maydoni tadbiri
8. Yomg'irli kecha
9. Stadion evakuatsiyasi
10. Toshkent final monitoringi

## Xavfsizlik eslatmasi

Bu o'yin real kuzatuv yoki shaxsni aniqlash tizimi emas. Hech qanday yuzni tanish, pasport ID, biometrik kuzatuv yoki real odamni aniqlash mavjud emas. Barcha odamlar faqat anonim `Agent_ID` orqali ifodalanadi.

## Optimizatsiya

BFS har frame emas, faqat grid o'zgarganda ishlaydi. Density va UI statistikasi interval bilan yangilanadi. Agentlar grid-based collision va smooth visual interpolation orqali yuradi, og'ir physics engine ishlatilmaydi.

## Kelajakda qo'shish mumkin

- Har level uchun alohida audio ogohlantirishlar
- Replay va analytics export
- Qo'shimcha kamera presetlari
- Kengaytirilgan multi-zone dashboard
- Ko'proq agent behavior profillari
