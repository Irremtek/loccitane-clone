<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import BaseButton from '../components/atoms/BaseButton.vue'

interface ServiceItem {
  id: string
  title: string
  priceLabel: string
  duration: string
  note?: string
  description: string
  image: string
}

interface StoreLocation {
  id: string
  name: string
  district: string
  city: string
}

interface AppointmentRecord {
  code: string
  serviceTitle: string
  duration: string
  priceLabel: string
  storeName: string
  storeCity: string
  date: string
  time: string
  fullName: string
  phone: string
  email: string
}

const STORAGE_KEY = 'loccitane_appointments_v1'

const services: ServiceItem[] = [
  {
    id: 'hair-analysis',
    title: 'SAÇ BAKIM ANALİZİ',
    priceLabel: 'Ücretsiz',
    duration: '15 dk',
    description:
      'Saç bakım analiz cihazımızla saçınızın ve saç derinizin ihtiyaçlarını belirleyin, size özel ürün önerilerini alın.',
    image:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1100&q=80'
  },
  {
    id: 'mind-scalp',
    title: 'MIND & SCALP MASAJI',
    priceLabel: '2500 TL',
    duration: '30 dk*',
    note: '*Servis ücreti mağazada ödenir. Servis sırasında 2500 TL ve üzeri alışveriş yapılması durumunda hizmet ücretsizdir.',
    description:
      'Saç derisi, cildin diğer bölgelerinden farklı, kendine özgü bir yapıya sahiptir. Sağlıklı saçlar saç köklerinden ve saç derisinden başlar. Saç serumlarıyla uygulanan Mind & Scalp masajının ardından saçlardaki stres %40 azalır.* (*20–38 yaş arası 22 kadın gönüllüyle yapılan değerlendirme.)',
    image:
      'https://mexphysio.com/wp-content/uploads/2025/09/Aromatherapy-Head-Massage-1-scaled.jpg'
  },
  {
    id: 'cilt analizi',
    title: 'CİLT ANALİZİ ',
    priceLabel: 'Ücretsiz',
    duration: '30 dk',
    description:
      'Nem bariyeri ölçümü ve botanik aktiflerle uygulanan kısa cilt canlandırma seansı.',
    image:
      'https://skinai-engine.pulpoar.com/assets/images/main-img1.png'
  },
  {
    id: 'shea-hand-care',
    title: 'KARITÉ EL & KOL MASAJI',
    priceLabel: 'Ücretsiz',
    duration: '20 dk',
    description:
      'Yoğun Karité yağı ile el ve bilek bölgesine rahatlatıcı bakım ve koku danışmanlığı.',
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1100&q=80'
  }
]

const stores: StoreLocation[] = [
  { id: 'akasya', name: 'Akasya AVM', district: 'Üsküdar', city: 'İstanbul' },
  { id: 'akbati', name: 'Akbatı AVM', district: 'Esenyurt', city: 'İstanbul' },
  { id: 'akmerkez', name: 'Akmerkez', district: 'Beşiktaş', city: 'İstanbul' },
  { id: 'aqua-florya', name: 'Aqua Florya', district: 'Bakırköy', city: 'İstanbul' },
  { id: 'bagdat', name: 'Bağdat Caddesi', district: 'Kadıköy', city: 'İstanbul' },
  { id: 'buyaka', name: 'Buyaka AVM', district: 'Ümraniye', city: 'İstanbul' },
  { id: 'capacity', name: 'Capacity AVM', district: 'Bakırköy', city: 'İstanbul' },
  { id: 'istinye-ist', name: 'İstinyePark', district: 'Sarıyer', city: 'İstanbul' },
  { id: 'nisantasi', name: 'Nişantaşı Abdi İpekçi', district: 'Şişli', city: 'İstanbul' },
  { id: 'armada', name: 'Armada AVM', district: 'Çankaya', city: 'Ankara' },
  { id: 'istinye-izmir', name: 'İstinyePark İzmir', district: 'Balçova', city: 'İzmir' },
  { id: 'korupark', name: 'Korupark AVM', district: 'Nilüfer', city: 'Bursa' },
  { id: 'marka', name: 'Marka AVM', district: 'Nilüfer', city: 'Bursa' },
  { id: 'star', name: 'Star AVM', district: 'Merkez', city: 'Yalova' }
]

const slots = ['11:00', '12:30', '14:00', '15:30', '17:00', '18:30']

const modalOpen = ref(false)
const step = ref<1 | 2 | 3 | 4>(1)
const selectedService = ref<ServiceItem>(services[0]!)
const storeQuery = ref('')
const selectedStore = ref<StoreLocation | null>(null)
const selectedDate = ref('2026-12-28')
const selectedTime = ref(slots[2]!)

const form = ref({
  fullName: '',
  phone: '',
  email: ''
})

const errorMsg = ref('')
const confirmed = ref<AppointmentRecord | null>(null)
const savedAppointments = ref<AppointmentRecord[]>([])

onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) savedAppointments.value = JSON.parse(raw)
  } catch {
    savedAppointments.value = []
  }
})

const filteredStores = computed(() => {
  const q = storeQuery.value.trim().toLowerCase()
  if (!q) return stores
  return stores.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.district.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q)
  )
})

const groupedStores = computed(() => {
  const map = new Map<string, StoreLocation[]>()
  for (const s of filteredStores.value) {
    const list = map.get(s.city) ?? []
    list.push(s)
    map.set(s.city, list)
  }
  return Array.from(map.entries())
})

const openBookingModal = (service: ServiceItem) => {
  selectedService.value = service
  selectedStore.value = null
  storeQuery.value = ''
  errorMsg.value = ''
  step.value = 1
  modalOpen.value = true
}

const chooseStore = (store: StoreLocation) => {
  selectedStore.value = store
  errorMsg.value = ''
  step.value = 2
}

const goToDetails = () => {
  errorMsg.value = ''
  if (!selectedDate.value || !selectedTime.value) {
    errorMsg.value = 'Lütfen tarih ve saat seçin.'
    return
  }
  step.value = 3
}

const submitAppointment = () => {
  errorMsg.value = ''
  if (!selectedStore.value) {
    errorMsg.value = 'Lütfen önce bir mağaza seçin.'
    step.value = 1
    return
  }
  if (!form.value.fullName.trim() || !form.value.phone.trim()) {
    errorMsg.value = 'Lütfen ad soyad ve telefon bilgisini girin.'
    return
  }

  const record: AppointmentRecord = {
    code: `RND-${Math.floor(10000 + Math.random() * 90000)}`,
    serviceTitle: selectedService.value.title,
    duration: selectedService.value.duration,
    priceLabel: selectedService.value.priceLabel,
    storeName: selectedStore.value.name,
    storeCity: `${selectedStore.value.district}, ${selectedStore.value.city}`,
    date: selectedDate.value,
    time: selectedTime.value,
    fullName: form.value.fullName.trim(),
    phone: form.value.phone.trim(),
    email: form.value.email.trim()
  }

  confirmed.value = record
  savedAppointments.value = [record, ...savedAppointments.value]
  step.value = 4

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedAppointments.value))
  } catch {
    // depolama hatasını yoksay
  }
}

const cancelAppointment = (code: string) => {
  savedAppointments.value = savedAppointments.value.filter((a) => a.code !== code)
  if (confirmed.value?.code === code) confirmed.value = null
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedAppointments.value))
  } catch {
    // depolama hatasını yoksay
  }
}
</script>

<template>
  <section class="bg-white py-10">
    <div class="loc-container max-w-6xl">
      <div class="mb-8 border-b border-[#E5E0D8] pb-5 text-center">
        <p class="text-[11px] uppercase tracking-[0.25em] text-[#B5840E]">Mağaza Hizmetleri</p>
        <h1 class="mt-2 font-serif text-4xl text-[#1C1C1C]">L&apos;Occitane Bakım &amp; Analiz Randevuları</h1>
        <p class="mx-auto mt-2 max-w-2xl text-sm text-[#666666]">
          Hizmeti seçin, açılan pencerede mağazanızı, gün ve saatinizi belirleyerek randevunuzu anında oluşturun.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        <article
          v-for="srv in services"
          :key="srv.id"
          class="group flex flex-col text-center"
        >
          <button
            type="button"
            class="aspect-[16/10] w-full overflow-hidden bg-[#FAF8F5]"
            @click="openBookingModal(srv)"
          >
            <img
              :src="srv.image"
              :alt="srv.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </button>

          <h2 class="mt-6 font-serif text-2xl tracking-[0.08em] text-[#1C1C1C]">
            {{ srv.title }}
          </h2>

          <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#666666]">
            {{ srv.description }}
          </p>

          <p class="mt-4 text-sm font-semibold text-[#1C1C1C]">
            {{ srv.priceLabel }} | {{ srv.duration }}
          </p>

          <p v-if="srv.note" class="mx-auto mt-1 max-w-xl text-xs text-[#666666]">
            {{ srv.note }}
          </p>

          <button
            type="button"
            class="mx-auto mt-4 inline-flex items-center gap-1 border-b border-[#1C1C1C] pb-0.5 text-sm text-[#1C1C1C] transition hover:border-[#B5840E] hover:text-[#B5840E]"
            @click="openBookingModal(srv)"
          >
            <span>Randevunuzu oluşturun</span>
            <span>›</span>
          </button>
        </article>
      </div>

      <div v-if="savedAppointments.length" class="mt-14 border border-[#E5E0D8] bg-[#FAF8F5] p-6">
        <h2 class="font-serif text-2xl text-[#1C1C1C]">Oluşturulan Randevularım</h2>
        <div class="mt-4 divide-y divide-[#E5E0D8]">
          <div
            v-for="item in savedAppointments"
            :key="item.code"
            class="flex flex-wrap items-center justify-between gap-4 py-3.5 text-sm"
          >
            <div>
              <p class="font-medium text-[#1C1C1C]">
                {{ item.serviceTitle }}
                <span class="ml-1 text-xs text-[#B5840E]">({{ item.code }})</span>
              </p>
              <p class="text-xs text-[#666666]">
                {{ item.storeName }} ({{ item.storeCity }}) · {{ item.date }} {{ item.time }} · {{ item.fullName }}
              </p>
            </div>
            <button
              type="button"
              class="border border-[#E5E0D8] bg-white px-3 py-1.5 text-xs text-[#1C1C1C] hover:border-[#1C1C1C]"
              @click="cancelAppointment(item.code)"
            >
              İptal Et
            </button>
          </div>
        </div>
      </div>
    </div>
<Teleport to="body">
      <div
        v-if="modalOpen"
        :style="{
          position: 'fixed',
          inset: '0px',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          backgroundColor: 'rgba(0, 0, 0, 0.55)'
        }"
        @click.self="modalOpen = false"
      >
        <div
          :style="{
            width: '100%',
            maxWidth: '820px',
            height: '600px',
            maxHeight: '86vh',
            backgroundColor: '#FFFFFF',
            color: '#1C1C1C',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(0,0,0,0.35)'
          }"
        >
          <!-- Üst Başlık -->
          <div
            :style="{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              padding: '24px 28px 10px 28px',
              flexShrink: 0
            }"
          >
            <div>
              <h3 style="font-family: Georgia, serif; font-size: 28px; line-height: 1.15; margin: 0;">
                {{
                  step === 1
                    ? 'Mağaza seçin'
                    : step === 2
                      ? 'Gün ve saat seçin'
                      : step === 3
                        ? 'Bilgileriniz'
                        : 'Randevu Onayı'
                }}
              </h3>
              <p style="font-size: 12px; color: #666666; margin: 4px 0 0 0;">
                {{ selectedService.title }}
              </p>
            </div>
            <button
              type="button"
              aria-label="Kapat"
              style="font-size: 20px; line-height: 1; padding: 4px 8px; cursor: pointer; background: transparent; border: none;"
              @click="modalOpen = false"
            >
              ✕
            </button>
          </div>

          <!-- 3 Adım Çizgisi -->
          <div
            :style="{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '20px',
              padding: '8px 28px 14px 28px',
              fontSize: '12px',
              fontWeight: 500,
              flexShrink: 0
            }"
          >
            <button
              type="button"
              :style="{
                textAlign: 'left',
                paddingBottom: '8px',
                background: 'transparent',
                border: 'none',
                borderBottom: step >= 1 ? '2px solid #B5840E' : '2px solid #E5E0D8',
                color: step >= 1 ? '#1C1C1C' : '#999999',
                cursor: 'pointer'
              }"
              @click="step = 1"
            >
              1. Mağaza
            </button>
            <button
              type="button"
              :disabled="!selectedStore"
              :style="{
                textAlign: 'left',
                paddingBottom: '8px',
                background: 'transparent',
                border: 'none',
                borderBottom: step >= 2 ? '2px solid #B5840E' : '2px solid #E5E0D8',
                color: step >= 2 ? '#1C1C1C' : '#999999',
                cursor: selectedStore ? 'pointer' : 'default'
              }"
              @click="selectedStore && (step = 2)"
            >
              2. Gün ve saat
            </button>
            <button
              type="button"
              :disabled="!selectedStore"
              :style="{
                textAlign: 'left',
                paddingBottom: '8px',
                background: 'transparent',
                border: 'none',
                borderBottom: step >= 3 ? '2px solid #B5840E' : '2px solid #E5E0D8',
                color: step >= 3 ? '#1C1C1C' : '#999999',
                cursor: selectedStore ? 'pointer' : 'default'
              }"
              @click="selectedStore && (step = 3)"
            >
              3. Bilgiler
            </button>
          </div>

          <!-- Alt Alan: Sol Liste + Sağ Krem Özet -->
          <div
            :style="{
              display: 'flex',
              flex: '1 1 auto',
              minHeight: 0,
              borderTop: '1px solid #E5E0D8'
            }"
          >
            <!-- Sol Adım -->
            <div
              :style="{
                flex: '1 1 auto',
                minWidth: 0,
                overflowY: 'auto',
                padding: '20px 28px'
              }"
            >
              <p
                v-if="errorMsg"
                class="mb-4 border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                {{ errorMsg }}
              </p>

              <div v-if="step === 1" class="space-y-4">
                <input
                  v-model="storeQuery"
                  type="search"
                  placeholder="Mağaza veya şehir arayın"
                  class="w-full border border-[#CCCCCC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
                />

                <div class="space-y-5">
                  <div v-for="[city, list] in groupedStores" :key="city">
                    <p class="mb-2 text-xs font-semibold text-[#666666]">{{ city }}</p>
                    <div class="divide-y divide-[#EFECE6] border-t border-[#EFECE6]">
                      <button
                        v-for="st in list"
                        :key="st.id"
                        type="button"
                        class="flex w-full items-center justify-between py-3 text-left transition hover:bg-[#FAF8F5] hover:px-2"
                        @click="chooseStore(st)"
                      >
                        <div>
                          <p class="text-sm font-semibold text-[#1C1C1C]">{{ st.name }}</p>
                          <p class="text-xs text-[#666666]">{{ st.district }}, {{ st.city }}</p>
                        </div>
                        <span class="text-sm text-[#666666]">›</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div v-else-if="step === 2" class="space-y-5">
                <div class="border border-[#E5E0D8] bg-[#FAF8F5] px-4 py-3 text-xs">
                  Seçili Mağaza: <strong>{{ selectedStore?.name }}</strong> ({{ selectedStore?.district }}, {{ selectedStore?.city }})
                </div>

                <div>
                  <label class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em]">Tarih</label>
                  <input
                    v-model="selectedDate"
                    type="date"
                    class="w-full border border-[#CCCCCC] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
                  />
                </div>

                <div>
                  <label class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em]">Saat</label>
                  <div class="grid grid-cols-3 gap-2.5">
                    <button
                      v-for="slot in slots"
                      :key="slot"
                      type="button"
                      class="border py-2.5 text-xs font-medium transition"
                      :class="
                        selectedTime === slot
                          ? 'border-[#1C1C1C] bg-[#1C1C1C] text-white'
                          : 'border-[#E5E0D8] bg-white text-[#1C1C1C] hover:border-[#B5840E]'
                      "
                      @click="selectedTime = slot"
                    >
                      {{ slot }}
                    </button>
                  </div>
                </div>

                <div class="flex gap-3 pt-2">
                  <BaseButton variant="outline" @click="step = 1">Geri</BaseButton>
                  <BaseButton variant="primary" @click="goToDetails">Devam Et</BaseButton>
                </div>
              </div>

              <div v-else-if="step === 3" class="space-y-4">
                <input
                  v-model="form.fullName"
                  type="text"
                  placeholder="Ad Soyad"
                  class="w-full border border-[#CCCCCC] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
                />
                <input
                  v-model="form.phone"
                  type="tel"
                  placeholder="Telefon (05xx xxx xx xx)"
                  class="w-full border border-[#CCCCCC] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
                />
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="E-posta (isteğe bağlı)"
                  class="w-full border border-[#CCCCCC] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
                />

                <div class="flex gap-3 pt-2">
                  <BaseButton variant="outline" @click="step = 2">Geri</BaseButton>
                  <BaseButton variant="gold" @click="submitAppointment">Randevuyu Onayla</BaseButton>
                </div>
              </div>

              <div v-else class="space-y-4 py-2">
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#B5840E]">
                  Randevunuz Oluşturuldu
                </p>
                <p class="font-serif text-2xl text-[#1C1C1C]">Kod: {{ confirmed?.code }}</p>
                <p class="text-sm text-[#666666]">
                  <strong>{{ confirmed?.storeName }}</strong> mağazasında
                  <strong>{{ confirmed?.date }}</strong> günü saat
                  <strong>{{ confirmed?.time }}</strong> için kaydınız alındı.
                </p>
                <BaseButton variant="primary" @click="modalOpen = false">Kapat</BaseButton>
              </div>
            </div>

            <!-- Sağ Krem Özet -->
            <aside
              :style="{
                width: '275px',
                flexShrink: 0,
                backgroundColor: '#F8F5EE',
                borderLeft: '1px solid #E5E0D8',
                padding: '24px',
                overflowY: 'auto'
              }"
            >
              <h4 style="font-family: Georgia, serif; font-size: 20px; line-height: 1.25; margin: 0;">
                {{ selectedService.title }}
              </h4>

              <div class="mt-5 space-y-3.5 text-sm">
                <div>
                  <p class="text-xs text-[#666666]">Süre</p>
                  <p class="font-medium text-[#1C1C1C]">{{ selectedService.duration }}</p>
                </div>
                <div>
                  <p class="text-xs text-[#666666]">Ücret</p>
                  <p class="font-medium text-[#1C1C1C]">{{ selectedService.priceLabel }}</p>
                </div>
                <div v-if="selectedStore">
                  <p class="text-xs text-[#666666]">Mağaza</p>
                  <p class="font-medium text-[#1C1C1C]">{{ selectedStore.name }}</p>
                </div>
                <div v-if="step >= 2 && selectedStore">
                  <p class="text-xs text-[#666666]">Tarih &amp; Saat</p>
                  <p class="font-medium text-[#1C1C1C]">{{ selectedDate }} · {{ selectedTime }}</p>
                </div>
              </div>

              <p class="mt-6 border-t border-[#E5E0D8] pt-4 text-xs leading-relaxed text-[#666666]">
                Randevunuzu, randevu saatinden 1 saat öncesine kadar iptal edebilir veya değiştirebilirsiniz.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </Teleport>
    </section>
</template>