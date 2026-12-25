import fs from 'node:fs'
import path from 'node:path'
import type { Brand, Campaign, Category, HeroBanner, Product } from '../app/types'

const outDir = path.resolve(process.cwd(), 'server-api/data')
fs.mkdirSync(outDir, { recursive: true })

const categories: Category[] = [
  { id: 'c1', slug: 'el-bakimi', name: 'El Bakımı', description: 'Shea yağı ve badem özlü yoğun nemlendirici el kremleri.', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c2', slug: 'yuz-bakimi', name: 'Yüz Bakımı', description: 'Immortelle ve Shea serileriyle aydınlatıcı ve onarıcı bakım.', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c3', slug: 'vucut-bakimi', name: 'Vücut Bakımı', description: 'Duş yağları, peelingler ve ipeksi vücut losyonları.', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c4', slug: 'sac-bakimi', name: 'Saç Bakımı', description: 'Aromakoloji esintili şampuan, krem ve saç maskeleri.', image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c5', slug: 'parfum', name: 'Parfüm', description: 'Provence çiçekleri ve narenciye notalarıyla Eau de Toilette & Parfum.', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c6', slug: 'erkek-bakimi', name: 'Erkek Bakımı', description: 'Cade ve Cedrat serileriyle tıraş ve günlük bakım.', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c7', slug: 'hediye-setleri', name: 'Hediye Setleri', description: 'Özel kutulu keşif ve yılbaşı/özel gün setleri.', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c8', slug: 'eko-yedek', name: 'Eko Yedekler', description: 'Daha az plastikle yeniden doldurulabilir bakım boyları.', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c9', slug: 'ev-kokulari', name: 'Ev Kokuları', description: 'Lavanta ve pamuk çiçeği aromalı oda spreyleri ve mumlar.', image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c10', slug: 'seyahat-boylari', name: 'Seyahat Boyları', description: 'Çantaya sığan mini bakım ve parfüm boyları.', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80', productCount: 0 },
  { id: 'c11', slug: 'banyo-keyfi', name: 'Banyo Keyfi', description: 'Köpük banyoları ve rahatlatıcı spa yağları.', image: 'https://images.unsplash.com/photo-1571875257727-256c39da42cf?auto=format&fit=crop&w=900&q=80', productCount: 0 }
]

const brands: Brand[] = [
  { id: 'b1', slug: 'karite-shea', name: 'Karite (Shea)', origin: 'Burkina Faso & Provence', tagline: 'Yoğun besleyici doğal yağlar.', image: categories[0].image },
  { id: 'b2', slug: 'badem-amande', name: 'Badem (Amande)', origin: 'Haute-Provence', tagline: 'Sıkılaştırıcı ve yumuşatıcı badem sütü.', image: categories[2].image },
  { id: 'b3', slug: 'immortelle', name: 'Immortelle', origin: 'Korsika', tagline: 'Yaşlanma karşıtı altın çiçek özü.', image: categories[1].image },
  { id: 'b4', slug: 'lavande', name: 'Lavande', origin: 'Haute-Provence', tagline: 'Sakinleştirici AOC lavanta.', image: categories[8].image },
  { id: 'b5', slug: 'verveine', name: 'Verveine', origin: 'Provence', tagline: 'Ferahlatıcı mine çiçeği.', image: categories[4].image },
  { id: 'b6', slug: 'rose', name: 'Rose', origin: 'Grasse', tagline: 'Kadifemsi gül notaları.', image: categories[9].image },
  { id: 'b7', slug: 'cade', name: 'Cade', origin: 'Güney Fransa', tagline: 'Erkeklere özel odunsu ardıç bakımı.', image: categories[5].image },
  { id: 'b8', slug: 'neroli-orchidee', name: 'Néroli & Orchidée', origin: 'Akdeniz', tagline: 'Portakal çiçeği ve beyaz orkide.', image: categories[6].image }
]

const campaigns: Campaign[] = [
  { id: 'cp1', slug: 'sezon-firsatlari', title: 'Provence Sezon Fırsatları', subtitle: 'Seçili serilerde %25’e varan avantajlar', discountText: '%25’e Varan İndirim', bannerImage: categories[6].image, endsAt: '2026-12-31' },
  { id: 'cp2', slug: 'eko-yedek-haftasi', title: 'Eko Yedek Haftası', subtitle: 'Yeniden doldur, doğayı ve bütçeni koru', discountText: 'Eko Avantaj', bannerImage: categories[7].image, endsAt: '2026-12-31' },
  { id: 'cp3', slug: 'ikili-bakim', title: 'İkili Bakım Rutini', subtitle: 'El + Vücut ikililerinde özel fiyat', discountText: 'Set Fiyatı', bannerImage: categories[0].image, endsAt: '2026-12-31' },
  { id: 'cp4', slug: 'kesif-hediyesi', title: 'Keşif Boyu Hediyeler', subtitle: 'Belirli tutar üzeri seçili hediyeler', discountText: 'Hediye', bannerImage: categories[9].image, endsAt: '2026-12-31' }
]

const banners: HeroBanner[] = [
  {
    id: 'h1',
    eyebrow: 'PROVENCE’TAN GELEN DOĞAL MİRAS',
    title: 'Karite Yağı El Kremi Koleksiyonu',
    subtitle: 'Kuru ve hassas eller için 24 saate kadar yoğun nem ve kadifemsi doku.',
    ctaText: 'KOLEKSİYONU KEŞFET',
    ctaHref: '/category/el-bakimi',
    image: categories[0].image,
    theme: 'dark'
  },
  {
    id: 'h2',
    eyebrow: 'ALTIN ÇİÇEK GÜCÜ',
    title: 'Immortelle Reset & Gençlik Bakımı',
    subtitle: 'Yorgunluk belirtilerine karşı aydınlatıcı ve pürüzsüzleştirici serum.',
    ctaText: 'İNCELE',
    ctaHref: '/category/yuz-bakimi',
    image: categories[1].image,
    theme: 'dark'
  },
  {
    id: 'h3',
    eyebrow: 'SÜRDÜRÜLEBİLİR LÜKS',
    title: 'Badem Duş Yağı Eko Yedekleri',
    subtitle: 'Suyla temas ettiğinde süt kıvamına dönüşen ikonik bakım.',
    ctaText: 'EKO YEDEKLER',
    ctaHref: '/category/eko-yedek',
    image: categories[7].image,
    theme: 'light'
  }
]

const productBases = [
  'El Kremi', 'Temizleme Yağı', 'Besleyici Serum', 'Gece Maskesi', 'Eau de Toilette',
  'Şampuan', 'Vücut Losyonu', 'Dudak Balmı', 'Oda Spreyi', 'Tıraş Jeli'
]

const products: Product[] = []
for (let i = 1; i <= 110; i++) {
  const cat = categories[(i - 1) % categories.length]
  const brand = brands[(i - 1) % brands.length]
  const campaign = campaigns[(i - 1) % campaigns.length]
  const base = productBases[(i - 1) % productBases.length]
  const price = 420 + ((i * 75) % 3400)
  const hasDiscount = i % 3 === 0
  const compareAtPrice = hasDiscount ? Math.round(price * 1.25) : undefined
  const slug = `${brand.slug}-${base.toLowerCase().replaceAll(' ', '-')}-${i}`

  products.push({
    id: `p-${i}`,
    slug,
    name: `${brand.name.split(' ')[0]} ${base} #${i}`,
    subtitle: `${brand.origin} esintili günlük ${cat.name.toLowerCase()} ürünü`,
    brand: brand.name,
    categorySlug: cat.slug,
    campaignSlug: hasDiscount ? campaign.slug : undefined,
    price,
    compareAtPrice,
    rating: Number((4.1 + (i % 9) * 0.1).toFixed(1)),
    reviewCount: 12 + ((i * 7) % 180),
    badge: i <= 6 ? 'Çok Satan' : hasDiscount ? 'İndirim' : i % 5 === 0 ? 'Yeni' : undefined,
    isBestSeller: i <= 16,
    isNew: i % 5 === 0,
    images: [cat.image, brand.image],
    description: `${brand.name} serisine ait bu ${base.toLowerCase()}, cildi kurutmadan nemlendirmeye ve doğal ışıltısını korumaya yardımcı olur.`,
    ingredients: 'Aqua, Butyrospermum Parkii Butter, Glycerin, Helianthus Annuus Seed Oil, Parfum.',
    usage: 'Temiz ve kuru cilde dairesel hareketlerle masaj yaparak uygulayın.',
    tags: [cat.slug, brand.slug, hasDiscount ? 'indirim' : 'klasik'],
    variants: [
      { id: `v-${i}-1`, label: 'Standart Boy', volume: '75 ml', price, compareAtPrice, sku: `LOC-${1000 + i}A`, stock: 24 },
      { id: `v-${i}-2`, label: 'Büyük Boy', volume: '150 ml', price: Math.round(price * 1.65), sku: `LOC-${1000 + i}B`, stock: 12 }
    ]
  })
}

for (const cat of categories) {
  cat.productCount = products.filter((p) => p.categorySlug === cat.slug).length
}

fs.writeFileSync(path.join(outDir, 'categories.json'), JSON.stringify(categories, null, 2))
fs.writeFileSync(path.join(outDir, 'brands.json'), JSON.stringify(brands, null, 2))
fs.writeFileSync(path.join(outDir, 'campaigns.json'), JSON.stringify(campaigns, null, 2))
fs.writeFileSync(path.join(outDir, 'banners.json'), JSON.stringify(banners, null, 2))
fs.writeFileSync(path.join(outDir, 'products.json'), JSON.stringify(products, null, 2))

console.log(`Seed tamamlandı: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka.`)