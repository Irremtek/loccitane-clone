<script setup lang="ts">
import { computed, ref } from 'vue';
import { useProductReviews } from '~/composables/useProductReviews';

const props = defineProps<{
  productSlug: string;
  productName?: string;
  baseRating?: number;
  baseCount?: number;
}>();

const { reviews, averageRating, totalCount, breakdown, addReview } = useProductReviews(
  () => props.productSlug,
  () => props.baseRating,
  () => props.baseCount,
  () => props.productName,
);

const isFormOpen = ref(false);
const sortBy = ref<'newest' | 'highest' | 'lowest'>('newest');
const starFilter = ref<number | null>(null);

const author = ref('');
const rating = ref(5);
const title = ref('');
const comment = ref('');
const formError = ref('');
const submittedNotice = ref(false);

const filteredReviews = computed(() => {
  let list = [...reviews.value];
  if (starFilter.value !== null) {
    list = list.filter((item) => item.rating === starFilter.value);
  }
  if (sortBy.value === 'highest') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sortBy.value === 'lowest') {
    list.sort((a, b) => a.rating - b.rating);
  } else {
    list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return list;
});

function handleSubmit() {
  formError.value = '';
  if (!comment.value.trim() || comment.value.trim().length < 8) {
    formError.value = 'Lütfen en az 8 karakterlik bir yorum yazın.';
    return;
  }

  addReview({
    author: author.value,
    rating: rating.value,
    title: title.value,
    comment: comment.value,
  });

  author.value = '';
  title.value = '';
  comment.value = '';
  rating.value = 5;
  isFormOpen.value = false;
  submittedNotice.value = true;
  setTimeout(() => {
    submittedNotice.value = false;
  }, 3500);
}
</script>

<template>
  <section id="reviews" class="mt-16 border-t border-neutral-200 pt-12 text-neutral-900">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-xs uppercase tracking-[0.2em] text-neutral-500">Müşteri Deneyimleri</p>
        <h2 class="mt-1 font-serif text-2xl tracking-tight">Yorumlar ve Değerlendirmeler</h2>
      </div>

      <button
        type="button"
        class="border border-neutral-900 bg-neutral-900 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
        @click="isFormOpen = !isFormOpen"
      >
        {{ isFormOpen ? 'Formu Kapat' : 'Yorum Yaz' }}
      </button>
    </div>

    <p
      v-if="submittedNotice"
      class="mt-4 border border-emerald-700/30 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900"
    >
      Değerlendirmeniz kaydedildi.
    </p>

    <!-- Özet & Dağılım -->
    <div class="mt-8 grid gap-8 border-b border-neutral-200 pb-10 md:grid-cols-12">
      <div class="flex flex-col justify-center md:col-span-4">
        <div class="flex items-baseline gap-3">
          <span class="font-serif text-5xl">{{ averageRating.toFixed(1) }}</span>
          <span class="text-sm text-neutral-500">/ 5</span>
        </div>
        <div class="mt-2 flex items-center gap-1 text-base text-amber-600" aria-hidden="true">
          <span v-for="n in 5" :key="n">{{ n <= Math.round(averageRating) ? '★' : '☆' }}</span>
        </div>
        <p class="mt-2 text-xs text-neutral-600">{{ totalCount }} değerlendirme</p>
      </div>

      <div class="space-y-2 md:col-span-8">
        <button
          v-for="row in breakdown"
          :key="row.star"
          type="button"
          class="group flex w-full items-center gap-3 text-left text-xs"
          :class="starFilter === row.star ? 'font-semibold text-neutral-950' : 'text-neutral-600'"
          @click="starFilter = starFilter === row.star ? null : row.star"
        >
          <span class="w-12 shrink-0">{{ row.star }} yıldız</span>
          <div class="h-2 flex-1 overflow-hidden bg-neutral-100">
            <div
              class="h-full bg-neutral-900 transition-all group-hover:bg-amber-700"
              :style="{ width: `${row.percent}%` }"
            />
          </div>
          <span class="w-10 text-right tabular-nums">{{ row.count }}</span>
        </button>
        <p v-if="starFilter !== null" class="pt-1 text-xs text-neutral-500">
          {{ starFilter }} yıldızlı yorumlar filtrelendi.
          <button type="button" class="underline" @click="starFilter = null">Filtreyi temizle</button>
        </p>
      </div>
    </div>

    <!-- Yorum Ekleme Formu -->
    <form
      v-if="isFormOpen"
      class="mt-8 space-y-4 border border-neutral-200 bg-neutral-50/70 p-6"
      @submit.prevent="handleSubmit"
    >
      <h3 class="text-sm font-semibold uppercase tracking-[0.12em]">Ürünü Değerlendirin</h3>

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="block text-xs text-neutral-600">Ad Soyad (veya Baş harf)</label>
          <input
            v-model="author"
            type="text"
            placeholder="Örn. Deniz Y."
            class="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900"
          />
        </div>

        <div>
          <label class="block text-xs text-neutral-600">Puanınız</label>
          <div class="mt-1 flex items-center gap-1.5">
            <button
              v-for="n in 5"
              :key="n"
              type="button"
              class="border px-2.5 py-1.5 text-sm transition"
              :class="
                n <= rating
                  ? 'border-neutral-900 bg-neutral-900 text-white'
                  : 'border-neutral-300 bg-white text-neutral-500'
              "
              @click="rating = n"
            >
              {{ n }} ★
            </button>
          </div>
        </div>
      </div>

      <div>
        <label class="block text-xs text-neutral-600">Başlık</label>
        <input
          v-model="title"
          type="text"
          placeholder="Örn. Kalıcılığı çok iyi"
          class="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900"
        />
      </div>

      <div>
        <label class="block text-xs text-neutral-600">Yorumunuz</label>
        <textarea
          v-model="comment"
          rows="4"
          placeholder="Ürün dokusu, kokusu veya kullanımı hakkındaki düşüncelerinizi paylaşın..."
          class="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900"
        />
      </div>

      <p v-if="formError" class="text-xs text-red-700">{{ formError }}</p>

      <div class="flex justify-end gap-3">
        <button
          type="button"
          class="border border-neutral-300 bg-white px-4 py-2 text-xs uppercase tracking-[0.12em]"
          @click="isFormOpen = false"
        >
          İptal
        </button>
        <button
          type="submit"
          class="bg-neutral-900 px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-neutral-800"
        >
          Yorumu Gönder
        </button>
      </div>
    </form>

    <!-- Sıralama & Yorum Listesi -->
    <div class="mt-8 flex items-center justify-between text-xs text-neutral-600">
      <span>{{ filteredReviews.length }} yorum gösteriliyor</span>
      <select
        v-model="sortBy"
        class="border border-neutral-300 bg-white px-3 py-1.5 text-xs text-neutral-900 outline-none"
      >
        <option value="newest">En Yeni</option>
        <option value="highest">En Yüksek Puan</option>
        <option value="lowest">En Düşük Puan</option>
      </select>
    </div>

    <div v-if="filteredReviews.length === 0" class="mt-6 border border-neutral-200 p-6 text-sm text-neutral-500">
      Bu filtreye uygun yorum bulunamadı.
    </div>

    <ul v-else class="mt-6 divide-y divide-neutral-200">
      <li v-for="item in filteredReviews" :key="item.id" class="py-6">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <span class="text-sm text-amber-600" aria-hidden="true">
              {{ '★'.repeat(item.rating) + '☆'.repeat(5 - item.rating) }}
            </span>
            <span class="text-sm font-semibold text-neutral-900">{{ item.title }}</span>
          </div>
          <span class="text-xs text-neutral-400">{{ item.createdAt }}</span>
        </div>

        <p class="mt-2 text-sm leading-relaxed text-neutral-700">{{ item.comment }}</p>

        <div class="mt-3 flex items-center gap-2 text-xs text-neutral-500">
          <span>{{ item.author }}</span>
          <span v-if="item.verifiedPurchase" class="border border-neutral-300 px-1.5 py-0.5 text-[10px] uppercase">
            Onaylı Alıcı
          </span>
        </div>
      </li>
    </ul>
  </section>
</template>