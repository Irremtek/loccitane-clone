<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

interface NavLinkItem {
  label: string
  to: string
}

interface FeaturedCard {
  title: string
  cta: string
  to: string
  image: string
  gradient: string
}

interface NavGroup {
  id: string
  label: string
  to?: string
  featuredTitle?: string
  children?: NavLinkItem[]
  cards?: FeaturedCard[]
}

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const router = useRouter()
const activeGroupId = ref<string | null>(null)

const navGroups: NavGroup[] = [
  { id: 'bestsellers', label: 'Çok Satanlar', to: '/category/el-bakimi?sort=rating' },
  { id: 'new-year', label: 'Yılbaşı 🎄', to: '/campaign/yilbasi-seckisi' },
  { id: 'campaigns', label: 'Kampanyalar', to: '/campaign/sezon-firsatlari' },
  {
    id: 'skin',
    label: 'Cilt Bakımı',
    featuredTitle: 'ÖNE ÇIKAN CİLT BAKIM SERİLERİ',
    children: [
      { label: 'Nemlendiriciler', to: '/category/yuz-bakimi' },
      { label: 'Serumlar & Yağlar', to: '/category/yuz-bakimi?sort=rating' },
      { label: 'Temizleyiciler & Tonikler', to: '/category/yuz-bakimi' },
      { label: 'Göz Çevresi Bakımı', to: '/category/yuz-bakimi' }
    ],
    cards: [
      {
        title: 'Immortelle Reset',
        cta: 'Koleksiyonu Keşfet',
        to: '/brand/immortelle',
        image: 'https://images.unsplash.com/photo-1608248597279-a99d160bfcbc?auto=format&fit=crop&w=900&q=80',
        gradient: 'from-[#3B2F23]/80 via-[#3B2F23]/25 to-transparent'
      },
      {
        title: 'Karite Konfor',
        cta: 'Koleksiyonu Keşfet',
        to: '/brand/karite',
        image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=80',
        gradient: 'from-[#1C1C1C]/80 via-[#1C1C1C]/25 to-transparent'
      }
    ]
  },
  {
    id: 'hand',
    label: 'El Bakımı',
    featuredTitle: 'EL BAKIMI FAVORİLERİ',
    children: [
      { label: 'El Kremleri', to: '/category/el-bakimi' },
      { label: 'Eko-Yedek El Kremleri', to: '/category/eko-yedek' },
      { label: 'El Sabunları', to: '/category/el-bakimi' },
      { label: 'Seyahat Boy Setler', to: '/category/hediye-setleri' }
    ],
    cards: [
      {
        title: 'Karite El Kremi',
        cta: 'Koleksiyonu Keşfet',
        to: '/category/el-bakimi',
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
        gradient: 'from-[#2A241E]/80 via-[#2A241E]/25 to-transparent'
      },
      {
        title: 'Badem El Bakımı',
        cta: 'Koleksiyonu Keşfet',
        to: '/brand/badem',
        image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80',
        gradient: 'from-[#4A3525]/80 via-[#4A3525]/25 to-transparent'
      }
    ]
  },
  {
    id: 'body',
    label: 'Vücut Bakımı',
    featuredTitle: 'PROVENCE VÜCUT RITÜELLERİ',
    children: [
      { label: 'Duş Yağları', to: '/category/vucut-bakimi' },
      { label: 'Vücut Losyonları & Kremleri', to: '/category/vucut-bakimi' },
      { label: 'Peeling & Arındırıcılar', to: '/category/vucut-bakimi' },
      { label: 'Eko-Yedek Duş Bakımı', to: '/category/eko-yedek' }
    ],
    cards: [
      {
        title: 'Lavande',
        cta: 'Koleksiyonu Keşfet',
        to: '/brand/lavande',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80',
        gradient: 'from-[#1F2937]/80 via-[#1F2937]/25 to-transparent'
      },
      {
        title: 'Badem Duş Yağı',
        cta: 'Koleksiyonu Keşfet',
        to: '/brand/badem',
        image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=80',
        gradient: 'from-[#3B2F23]/80 via-[#3B2F23]/25 to-transparent'
      }
    ]
  },
  {
    id: 'hair',
    label: 'Saç Bakımı',
    featuredTitle: 'AROMAKOLOJİ SAÇ BAKIMI',
    children: [
      { label: 'Şampuanlar', to: '/category/sac-bakimi' },
      { label: 'Saç Kremleri & Maskeler', to: '/category/sac-bakimi' },
      { label: 'Eko-Yedek Şampuanlar', to: '/category/eko-yedek' }
    ]
  },
  {
    id: 'fragrance',
    label: 'Parfüm',
    featuredTitle: 'KOKULAR & EV ATMOSFERİ',
    children: [
      { label: 'Eau de Toilette & Parfum', to: '/category/parfum' },
      { label: 'Ev Kokuları & Mumlar', to: '/category/parfum' }
    ]
  },
  {
    id: 'men',
    label: 'Erkek Bakımı',
    featuredTitle: 'ERKEK BAKIM SERİLERİ',
    children: [
      { label: 'Cade Serisi', to: '/category/erkek-bakimi' },
      { label: 'Tıraş Sonrası Bakım', to: '/category/erkek-bakimi' }
    ]
  },
  {
    id: 'refills',
    label: 'Eko-Yedekler',
    featuredTitle: 'SÜRDÜRÜLEBİLİR EKO-YEDEKLER',
    children: [
      { label: 'Tüm Eko-Yedekler', to: '/category/eko-yedek' },
      { label: 'Duş & El Yedekleri', to: '/category/eko-yedek' }
    ]
  },
  {
    id: 'collections',
    label: 'Koleksiyonlar',
    featuredTitle: 'EN ÇOK SEVİLEN KOLEKSİYONLARIMIZ',
    children: [
      { label: 'Amande (Almond)', to: '/brand/badem' },
      { label: 'Karité Confort (Shea)', to: '/brand/karite' },
      { label: 'Flora Orchestra', to: '/campaign/flora-orchestra' },
      { label: 'Immortelle', to: '/brand/immortelle' },
      { label: 'Ekolojik & Ekonomik Yedekler', to: '/category/eko-yedek' },
      { label: 'Tüm Ürünleri Görüntüle', to: '/search' }
    ],
    cards: [
      {
        title: 'Woodies',
        cta: 'Koleksiyonu Keşfet',
        to: '/brand/woodies',
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80',
        gradient: 'from-[#3F2E21]/85 via-[#3F2E21]/30 to-transparent'
      },
      {
        title: 'Lavande',
        cta: 'Koleksiyonu Keşfet',
        to: '/brand/lavande',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80',
        gradient: 'from-[#2A2D38]/85 via-[#2A2D38]/30 to-transparent'
      }
    ]
  },
  {
    id: 'gifts',
    label: 'Hediyeler & Setler',
    featuredTitle: 'HEDİYE REHBERİ',
    children: [
      { label: 'Hediye Setleri', to: '/category/hediye-setleri' },
      { label: 'Yılbaşı Kutuları', to: '/campaign/yilbasi-seckisi' }
    ]
  }
]

const activeGroup = computed(
  () => navGroups.find((g) => g.id === activeGroupId.value) ?? null
)

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) activeGroupId.value = null
  }
)

const handleSelectGroup = (group: NavGroup) => {
  if (group.children?.length) {
    activeGroupId.value = group.id
    return
  }
  emit('close')
  router.push(group.to || '/')
}

const go = (to: string) => {
  emit('close')
  router.push(to)
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 flex">
      <!-- Arka plan karartma -->
      <div class="fixed inset-0 bg-black/45" @click="emit('close')" />

      <!-- Sol Çekmece -->
      <aside class="relative z-10 flex h-full w-full max-w-[360px] shrink-0 flex-col overflow-y-auto bg-white px-7 py-6 text-[#1C1C1C] shadow-2xl">
        <div class="flex items-center justify-between pb-4">
          <button
            v-if="activeGroup"
            type="button"
            class="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#1C1C1C] hover:text-[#B5840E]"
            @click="activeGroupId = null"
          >
            <span>←</span>
            <span>GERİ</span>
          </button>
          <button
            v-else
            type="button"
            class="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#1C1C1C] hover:text-[#B5840E]"
            @click="emit('close')"
          >
            <span>✕</span>
            <span>KAPAT</span>
          </button>
        </div>

        <nav class="mt-2 flex flex-col">
          <button
            v-for="item in navGroups"
            :key="item.id"
            type="button"
            class="flex w-full items-center justify-between py-3 text-left font-serif text-[21px] transition"
            :class="
              activeGroupId === item.id
                ? 'bg-[#FAF8F5] px-3 -mx-3 font-medium text-[#1C1C1C] underline underline-offset-4'
                : 'text-[#1C1C1C] hover:text-[#B5840E]'
            "
            @click="handleSelectGroup(item)"
          >
            <span>{{ item.label }}</span>
            <span v-if="item.children?.length" class="text-lg text-[#666666]">›</span>
          </button>

          <div class="mt-4 border-t border-[#E5E0D8] pt-5">
            <button
              type="button"
              class="w-full text-left font-serif text-[20px] text-[#1C1C1C] transition hover:text-[#B5840E]"
              @click="go('/store-appointment')"
            >
              Mağaza Bakım Randevusu
            </button>
          </div>
        </nav>
      </aside>

      <!-- Sağ Mega Koleksiyon Paneli (Masaüstü) -->
      <section
        v-if="activeGroup?.children?.length"
        class="relative z-10 hidden h-full flex-1 overflow-y-auto border-l border-[#E5E0D8] bg-[#FAF8F5] px-12 py-12 text-[#1C1C1C] md:block"
      >
        <div class="max-w-4xl">
          <div class="flex items-center justify-between border-b border-[#E5E0D8] pb-4">
            <p class="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1C]">
              {{ activeGroup.featuredTitle || activeGroup.label }}
            </p>
            <button
              type="button"
              class="text-xs uppercase tracking-[0.14em] text-[#666666] hover:text-[#1C1C1C]"
              @click="activeGroupId = null"
            >
              Paneli Kapat
            </button>
          </div>

          <div class="mt-7 grid grid-cols-2 gap-x-12 gap-y-4">
            <button
              v-for="child in activeGroup.children"
              :key="child.label"
              type="button"
              class="text-left text-[15px] text-[#1C1C1C] transition hover:text-[#B5840E] hover:underline"
              @click="go(child.to)"
            >
              {{ child.label }}
            </button>
          </div>

          <div v-if="activeGroup.cards?.length" class="mt-10 grid grid-cols-2 gap-6">
            <button
              v-for="card in activeGroup.cards"
              :key="card.title"
              type="button"
              class="group relative aspect-[4/5] overflow-hidden bg-[#1C1C1C] text-left"
              @click="go(card.to)"
            >
              <img
                :src="card.image"
                :alt="card.title"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t" :class="card.gradient" />
              <div class="absolute inset-x-0 bottom-0 p-6 text-white">
                <p class="font-serif text-3xl leading-tight">{{ card.title }}</p>
                <span class="mt-2 inline-block border-b border-white/80 pb-0.5 text-sm text-white/95">
                  {{ card.cta }}
                </span>
              </div>
            </button>
          </div>

          <div class="mt-8 flex justify-center text-[#666666]">
            <button
              type="button"
              class="text-xs uppercase tracking-[0.18em] hover:text-[#1C1C1C]"
              @click="go('/search')"
            >
              ⌄ Tüm Koleksiyonlar
            </button>
          </div>
        </div>
      </section>
    </div>
  </Teleport>
</template>