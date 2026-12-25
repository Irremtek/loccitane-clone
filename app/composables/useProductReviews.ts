import { computed, ref, watch } from 'vue';
import type { ProductReview, ReviewDraft } from '~/types';

const STORAGE_KEY = 'loccitane-clone-reviews-v1';

const DEFAULT_REVIEWS: Record<string, ProductReview[]> = {
  'cade-eau-de-toilette-15': [
    {
      id: 'seed-cade-1',
      productSlug: 'cade-eau-de-toilette-15',
      author: 'Mert K.',
      rating: 5,
      title: 'Ferah ve kalıcı',
      comment: 'Günlük kullanımda rahatsız etmeyen odunsu bir dokusu var. Şişe tasarımı da çok şık.',
      createdAt: '2026-11-18',
      verifiedPurchase: true,
    },
    {
      id: 'seed-cade-2',
      productSlug: 'cade-eau-de-toilette-15',
      author: 'Selin A.',
      rating: 4,
      title: 'Hediye için ideal',
      comment: 'Eşime aldım, ilk sıkımda biraz yoğun ama yarım saat sonra çok dengeli oturuyor.',
      createdAt: '2026-10-04',
      verifiedPurchase: true,
    },
  ],
};

function readStorage(): Record<string, ProductReview[]> {
  if (!import.meta.client) return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ProductReview[]>) : {};
  } catch {
    return {};
  }
}

function writeStorage(data: Record<string, ProductReview[]>) {
  if (!import.meta.client) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Kota veya gizli mod hatalarını sessizce geç
  }
}

function buildFallbackReviews(slug: string, productName?: string): ProductReview[] {
  const label = productName || 'bu ürün';
  return [
    {
      id: `${slug}-fb-1`,
      productSlug: slug,
      author: 'Ayşe D.',
      rating: 5,
      title: 'Beklentimi karşıladı',
      comment: `${label} dokusu ve kokusu oldukça başarılı, düzenli kullanımda fark ediliyor.`,
      createdAt: '2026-11-12',
      verifiedPurchase: true,
    },
    {
      id: `${slug}-fb-2`,
      productSlug: slug,
      author: 'Emre T.',
      rating: 4,
      title: 'Temiz içerik hissi',
      comment: 'Ağır bir kalıntı bırakmıyor. İndirim dönemlerinde tekrar tercih ederim.',
      createdAt: '2026-09-27',
      verifiedPurchase: false,
    },
  ];
}

export function useProductReviews(
  slug: () => string,
  baseRating?: () => number | undefined,
  baseCount?: () => number | undefined,
  productName?: () => string | undefined,
) {
  const store = ref<Record<string, ProductReview[]>>({});

  if (import.meta.client) {
    store.value = readStorage();
  }

  watch(
    store,
    (val) => {
      writeStorage(val);
    },
    { deep: true },
  );

  const reviews = computed<ProductReview[]>(() => {
    const currentSlug = slug();
    if (!currentSlug) return [];
    const custom = store.value[currentSlug];
    if (custom && custom.length > 0) return custom;
    return DEFAULT_REVIEWS[currentSlug] ?? buildFallbackReviews(currentSlug, productName?.());
  });

  const averageRating = computed(() => {
    const list = reviews.value;
    if (!list.length) return Number((baseRating?.() ?? 4.5).toFixed(1));
    const sum = list.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / list.length).toFixed(1));
  });

  const totalCount = computed(() => {
    const customCount = store.value[slug()]?.length ?? 0;
    const base = baseCount?.() ?? 0;
    return customCount > 0 ? Math.max(reviews.value.length, base + customCount - 2) : reviews.value.length;
  });

  const breakdown = computed(() => {
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const r of reviews.value) {
      counts[r.rating] = (counts[r.rating] ?? 0) + 1;
    }
    const total = reviews.value.length || 1;
    return [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: counts[star] ?? 0,
      percent: Math.round(((counts[star] ?? 0) / total) * 100),
    }));
  });

  function addReview(draft: ReviewDraft) {
    const currentSlug = slug();
    if (!currentSlug) return;
    const currentList = [...reviews.value];
    const newItem: ProductReview = {
      id: `rev-${Date.now()}`,
      productSlug: currentSlug,
      author: draft.author.trim() || 'Misafir Kullanıcı',
      rating: Math.min(5, Math.max(1, Math.round(draft.rating))),
      title: draft.title.trim() || 'Değerlendirme',
      comment: draft.comment.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      verifiedPurchase: true,
    };
    store.value = {
      ...store.value,
      [currentSlug]: [newItem, ...currentList],
    };
  }

  return {
    reviews,
    averageRating,
    totalCount,
    breakdown,
    addReview,
  };
}