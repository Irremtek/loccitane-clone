<template>
  <footer class="mt-16 border-t border-[#E5E0D8] bg-[#FAF8F5] text-[#1C1C1C]">
    <div class="loc-container grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <p class="font-serif text-2xl font-bold tracking-[0.2em]">L’OCCITANE</p>
        <p class="mt-3 text-xs leading-relaxed text-[#666666]">
          1976’dan bu yana Provence’ın doğal içeriklerini sürdürülebilir formüllerle buluşturuyoruz.
        </p>
      </div>
      <div>
        <h3 class="text-xs font-bold uppercase tracking-[0.16em]">Kurumsal</h3>
        <ul class="mt-4 space-y-2 text-xs text-[#666666]">
          <li><NuxtLink to="/about" class="hover:text-[#1C1C1C]">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/brand/karite-shea" class="hover:text-[#1C1C1C]">Koleksiyonlar</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-[#1C1C1C]">İletişim</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="text-xs font-bold uppercase tracking-[0.16em]">Müşteri Hizmetleri</h3>
        <ul class="mt-4 space-y-2 text-xs text-[#666666]">
          <li><NuxtLink to="/faq" class="hover:text-[#1C1C1C]">SSS / Yardım</NuxtLink></li>
          <li><NuxtLink to="/returns" class="hover:text-[#1C1C1C]">İade ve Değişim</NuxtLink></li>
          <li><NuxtLink to="/privacy" class="hover:text-[#1C1C1C]">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/terms" class="hover:text-[#1C1C1C]">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="text-xs font-bold uppercase tracking-[0.16em]">Hesabım</h3>
        <ul class="mt-4 space-y-2 text-xs text-[#666666]">
          <li><NuxtLink to="/account/orders" class="hover:text-[#1C1C1C]">Siparişlerim</NuxtLink></li>
          <li><NuxtLink to="/account/addresses" class="hover:text-[#1C1C1C]">Adreslerim</NuxtLink></li>
          <li><NuxtLink to="/cart" class="hover:text-[#1C1C1C]">Sepetim</NuxtLink></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-[#E5E0D8] py-4 text-center text-[11px] text-[#666666]">
      © 2026 L’Occitane en Provence Türkiye — Eğitim Amaçlı Ön Yüz Klonu
    </div>
  </footer>
</template>