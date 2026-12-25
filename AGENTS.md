# AGENTS.md - L'Occitane Klonu Proje Kuralları

## Teknoloji Yığını
- Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript (`strict: true`)
- Pinia (state yönetimi), Tailwind CSS
- Yerel katalog verisi: Express.js (`server-api/`, port 3001)
- Kullanıcı verisi: Firebase Auth + Cloud Firestore

## Atomic Design Kuralları
- `components/atoms/`: En küçük parçalar. Store veya API çağrısı içermez.
- `components/molecules/`: Atomlardan oluşur. Yalnızca prop/emit kullanır, store'a erişmez.
- `components/organisms/`: Bağımsız bölümler. Composable ve store kullanabilir.
- `layouts/`: Sadece iskelet ve `<slot />` içerir.
- `pages/`: Veriyi çeker ve organism'leri bir araya getirir.
- Bağımlılık yönü yalnızca yukarı doğrudur (atom -> molecule -> organism).

## Yasaklar
- Options API kullanılmaz.
- Açık `any` tipi kullanılmaz.
- Gizli anahtarlar (`.env`) repoya eklenmez.