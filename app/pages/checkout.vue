<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCartStore } from '../stores/cart'
import BaseButton from '../components/atoms/BaseButton.vue'
import BasePrice from '../components/atoms/BasePrice.vue'

definePageMeta({ layout: 'checkout' })

interface OrderSnapshot {
  items: Array<{ variantId: string; name: string; quantity: number; unitPrice: number }>
  subtotal: number
  shippingFee: number
  giftWrapFee: number
  grandTotal: number
}

const cart = useCartStore()

const step = ref<1 | 2 | 3 | 4>(1)
const orderCode = ref('')
const errorMsg = ref('')
const orderSummary = ref<OrderSnapshot | null>(null)

const address = ref({
  fullName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  line: ''
})

const delivery = ref({
  method: 'standard' as 'standard' | 'pickup',
  giftWrap: true,
  note: ''
})

const payment = ref({
  holder: '',
  cardNumber: '',
  expiry: '',
  cvv: ''
})

const shippingFee = computed(() => {
  if (delivery.value.method === 'pickup') return 0
  return cart.subtotal >= 1500 ? 0 : 99
})

const giftWrapFee = computed(() => (delivery.value.giftWrap ? 45 : 0))
const grandTotal = computed(() => cart.subtotal + shippingFee.value + giftWrapFee.value)

const displayedItems = computed(() => orderSummary.value?.items ?? cart.items)
const displayedSubtotal = computed(() => orderSummary.value?.subtotal ?? cart.subtotal)
const displayedShippingFee = computed(() => orderSummary.value?.shippingFee ?? shippingFee.value)
const displayedGiftWrapFee = computed(() => orderSummary.value?.giftWrapFee ?? giftWrapFee.value)
const displayedGrandTotal = computed(() => orderSummary.value?.grandTotal ?? grandTotal.value)

const onCardNumberInput = (e: Event) => {
  const input = e.target as HTMLInputElement
  const digits = input.value.replace(/\D/g, '').slice(0, 16)
  const grouped = digits.match(/.{1,4}/g)?.join(' ') ?? ''
  payment.value.cardNumber = grouped
}

const onExpiryInput = (e: Event) => {
  const input = e.target as HTMLInputElement
  const digits = input.value.replace(/\D/g, '').slice(0, 4)
  payment.value.expiry = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

const nextFromAddress = () => {
  errorMsg.value = ''
  if (!address.value.fullName.trim() || !address.value.phone.trim() || !address.value.line.trim()) {
    errorMsg.value = 'Lütfen ad soyad, telefon ve açık adres alanlarını doldurun.'
    return
  }
  step.value = 2
}

const nextFromDelivery = () => {
  errorMsg.value = ''
  step.value = 3
}

const completeOrder = () => {
  errorMsg.value = ''
  const digits = payment.value.cardNumber.replace(/\D/g, '')
  if (!payment.value.holder.trim() || digits.length < 12) {
    errorMsg.value = 'Demo ödeme için kart üzerindeki isim ve en az 12 haneli kart numarası girin.'
    return
  }

  orderSummary.value = {
    items: cart.items.map((item) => ({
      variantId: item.variantId,
      name: item.name,
      quantity: item.quantity,
      unitPrice: item.unitPrice
    })),
    subtotal: cart.subtotal,
    shippingFee: shippingFee.value,
    giftWrapFee: giftWrapFee.value,
    grandTotal: grandTotal.value
  }

  orderCode.value = `LOC-${Math.floor(100000 + Math.random() * 900000)}`
  cart.items = []
  step.value = 4
}
</script>

<template>
  <section class="mx-auto max-w-5xl px-4 py-10">
    <!-- Adım Göstergesi -->
    <div class="mb-8 grid grid-cols-2 gap-2 border-b border-[#E5E0D8] pb-5 sm:grid-cols-4">
      <div
        v-for="(label, idx) in ['1. Adres', '2. Kargo & Hediye', '3. Ödeme', '4. Onay']"
        :key="label"
        class="border px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em]"
        :class="
          step === idx + 1
            ? 'border-[#1C1C1C] bg-[#1C1C1C] text-white'
            : step > idx + 1
              ? 'border-[#D4A017] bg-[#FAF8F5] text-[#1C1C1C]'
              : 'border-[#E5E0D8] bg-white text-[#666666]'
        "
      >
        {{ label }}
      </div>
    </div>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <!-- Sol Adım Formu -->
      <div class="border border-[#E5E0D8] bg-white p-6 lg:col-span-2">
        <p v-if="errorMsg" class="mb-4 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {{ errorMsg }}
        </p>

        <!-- Adım 1: Adres -->
        <div v-if="step === 1" class="space-y-4">
          <h1 class="font-serif text-2xl text-[#1C1C1C]">Teslimat Adresi</h1>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              v-model="address.fullName"
              type="text"
              placeholder="Ad Soyad"
              class="border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
            />
            <input
              v-model="address.phone"
              type="tel"
              placeholder="Telefon (05xx xxx xx xx)"
              class="border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
            />
            <input
              v-model="address.city"
              type="text"
              placeholder="Şehir"
              class="border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
            />
            <input
              v-model="address.district"
              type="text"
              placeholder="İlçe"
              class="border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
            />
          </div>
          <textarea
            v-model="address.line"
            rows="3"
            placeholder="Mahalle, sokak, bina no, daire bilgisi"
            class="w-full border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
          />
          <div class="pt-2">
            <BaseButton variant="primary" @click="nextFromAddress">Kargo Adımına Geç</BaseButton>
          </div>
        </div>

        <!-- Adım 2: Kargo & Hediye -->
        <div v-else-if="step === 2" class="space-y-5">
          <h1 class="font-serif text-2xl text-[#1C1C1C]">Kargo ve Hediye Seçenekleri</h1>

          <div class="space-y-3">
            <label class="flex cursor-pointer items-center justify-between border border-[#E5E0D8] p-4">
              <span class="flex items-center gap-3 text-sm">
                <input v-model="delivery.method" type="radio" value="standard" />
                <span>Standart Provence Kargo</span>
              </span>
              <span class="text-xs text-[#666666]">{{ shippingFee === 0 ? 'Ücretsiz' : '99 TL' }}</span>
            </label>

            <label class="flex cursor-pointer items-center justify-between border border-[#E5E0D8] p-4">
              <span class="flex items-center gap-3 text-sm">
                <input v-model="delivery.method" type="radio" value="pickup" />
                <span>Mağazadan Ücretsiz Teslim Al</span>
              </span>
              <span class="text-xs text-[#666666]">Ücretsiz</span>
            </label>
          </div>

          <label class="flex cursor-pointer items-center gap-3 border border-[#E5E0D8] bg-[#FAF8F5] p-4 text-sm">
            <input v-model="delivery.giftWrap" type="checkbox" />
            <span>L&apos;Occitane imzalı hediye paketi eklensin (+45 TL)</span>
          </label>

          <input
            v-model="delivery.note"
            type="text"
            placeholder="Hediye notu (isteğe bağlı)"
            class="w-full border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
          />

          <div class="flex flex-wrap gap-3 pt-2">
            <BaseButton variant="outline" @click="step = 1">Geri</BaseButton>
            <BaseButton variant="primary" @click="nextFromDelivery">Ödeme Adımına Geç</BaseButton>
          </div>
        </div>

        <!-- Adım 3: Göstermelik Ödeme -->
        <div v-else-if="step === 3" class="space-y-4">
          <h1 class="font-serif text-2xl text-[#1C1C1C]">Kart Bilgileri (Göstermelik)</h1>
          <p class="text-xs text-[#666666]">
            Bu ekran simülasyondur; gerçek kart çekimi yapılmaz.
          </p>
          <input
            v-model="payment.holder"
            type="text"
            placeholder="Kart Üzerindeki Ad Soyad"
            class="w-full border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
          />
          <input
            :value="payment.cardNumber"
            type="text"
            inputmode="numeric"
            maxlength="19"
            placeholder="Kart Numarası (ör. 4543 1234 5678 9010)"
            class="w-full border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
            @input="onCardNumberInput"
          />
          <div class="grid grid-cols-2 gap-4">
            <input
              :value="payment.expiry"
              type="text"
              inputmode="numeric"
              maxlength="5"
              placeholder="AA/YY"
              class="border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
              @input="onExpiryInput"
            />
            <input
              v-model="payment.cvv"
              type="text"
              inputmode="numeric"
              maxlength="4"
              placeholder="CVV"
              class="border border-[#E5E0D8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1C1C1C]"
            />
          </div>
          <div class="flex flex-wrap gap-3 pt-2">
            <BaseButton variant="outline" @click="step = 2">Geri</BaseButton>
            <BaseButton variant="gold" @click="completeOrder">Siparişi Tamamla</BaseButton>
          </div>
        </div>

        <!-- Adım 4: Onay -->
        <div v-else class="space-y-4 py-4">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A017]">Sipariş Alındı</p>
          <h1 class="font-serif text-3xl text-[#1C1C1C]">Teşekkür ederiz, {{ address.fullName }}.</h1>
          <p class="text-sm text-[#666666]">
            Sipariş numaranız: <strong class="text-[#1C1C1C]">{{ orderCode }}</strong>
          </p>
          <p class="text-sm text-[#666666]">
            Teslimat adresi: {{ address.line }} {{ address.district }} / {{ address.city }}
          </p>
          <div class="pt-3">
            <NuxtLink to="/">
              <BaseButton variant="primary">Ana Sayfaya Dön</BaseButton>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Sağ Sipariş Özeti -->
      <aside class="h-fit border border-[#E5E0D8] bg-[#FAF8F5] p-6 space-y-4">
        <h2 class="font-serif text-2xl text-[#1C1C1C]">Sipariş Özeti</h2>

        <div class="space-y-2 border-b border-[#E5E0D8] pb-4 text-sm">
          <div v-for="item in displayedItems" :key="item.variantId" class="flex justify-between gap-2">
            <span class="text-[#1C1C1C]">{{ item.name }} × {{ item.quantity }}</span>
            <span class="font-medium">{{ item.unitPrice * item.quantity }} TL</span>
          </div>
          <p v-if="displayedItems.length === 0 && step !== 4" class="text-xs text-[#666666]">
            Sepetiniz boş görünüyor; demo akışı yine de test edebilirsiniz.
          </p>
        </div>

        <div class="space-y-2 text-xs text-[#666666]">
          <div class="flex justify-between">
            <span>Ara Toplam</span>
            <span>{{ displayedSubtotal }} TL</span>
          </div>
          <div class="flex justify-between">
            <span>Kargo</span>
            <span>{{ displayedShippingFee === 0 ? 'Ücretsiz' : `${displayedShippingFee} TL` }}</span>
          </div>
          <div class="flex justify-between">
            <span>Hediye Paketi</span>
            <span>{{ displayedGiftWrapFee === 0 ? 'Yok' : `${displayedGiftWrapFee} TL` }}</span>
          </div>
        </div>

        <div class="flex items-center justify-between border-t border-[#E5E0D8] pt-4">
          <span class="text-xs font-semibold uppercase tracking-[0.14em]">Genel Toplam</span>
          <BasePrice :price="displayedGrandTotal" size="lg" />
        </div>
      </aside>
    </div>
  </section>
</template>