import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import cors from 'cors'
import type { ApiResponse, Brand, Campaign, Category, HeroBanner, Product } from '../app/types'

const app = express()
const PORT = Number(process.env.API_PORT || 3001)
const dataDir = path.resolve(process.cwd(), 'server-api/data')

app.use(cors())
app.use(express.json())

const readJson = <T>(file: string): T => {
  const fullPath = path.join(dataDir, file)
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Veri dosyası bulunamadı: ${file}`)
  }
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as T
}

const ok = <T>(res: express.Response, data: T, meta?: ApiResponse<T>['meta']) => {
  const body: ApiResponse<T> = { success: true, data, ...(meta ? { meta } : {}) }
  res.json(body)
}

app.get('/api/health', (_req, res) => ok(res, { status: 'ok', port: PORT }))

app.get('/api/products', (req, res) => {
  try {
    let list = readJson<Product[]>('products.json')
    const q = String(req.query.q || '').trim().toLowerCase()
    const category = String(req.query.category || '').trim()
    const brand = String(req.query.brand || '').trim()
    const campaign = String(req.query.campaign || '').trim()
    const minPrice = req.query.minPrice ? Number(req.query.minPrice) : undefined
    const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : undefined
    const sort = String(req.query.sort || 'featured')
    const page = Math.max(1, Number(req.query.page || 1))
    const limit = Math.min(60, Math.max(1, Number(req.query.limit || 12)))

    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q))
    if (category) list = list.filter((p) => p.categorySlug === category)
    if (brand) list = list.filter((p) => p.brand.toLowerCase().includes(brand.toLowerCase()))
    if (campaign) list = list.filter((p) => p.campaignSlug === campaign)
    if (minPrice !== undefined && !Number.isNaN(minPrice)) list = list.filter((p) => p.price >= minPrice)
    if (maxPrice !== undefined && !Number.isNaN(maxPrice)) list = list.filter((p) => p.price <= maxPrice)

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    else if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)

    const total = list.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const items = list.slice((page - 1) * limit, page * limit)

    ok(res, items, { page, limit, total, totalPages })
  } catch (err) {
    res.status(500).json({ success: false, data: [], error: (err as Error).message })
  }
})

app.get('/api/products/best-sellers', (_req, res) => {
  const list = readJson<Product[]>('products.json').filter((p) => p.isBestSeller).slice(0, 12)
  ok(res, list)
})

app.get('/api/products/new', (_req, res) => {
  const list = readJson<Product[]>('products.json').filter((p) => p.isNew).slice(0, 12)
  ok(res, list)
})

app.get('/api/products/search', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase()
  const list = readJson<Product[]>('products.json').filter((p) => !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q))
  ok(res, list.slice(0, 24))
})

app.get('/api/products/suggestions', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase()
  const list = readJson<Product[]>('products.json')
    .filter((p) => !q || p.name.toLowerCase().includes(q))
    .slice(0, 6)
    .map((p) => ({ slug: p.slug, name: p.name, price: p.price, image: p.images[0] }))
  ok(res, list)
})

app.get('/api/products/:slug', (req, res) => {
  const product = readJson<Product[]>('products.json').find((p) => p.slug === req.params.slug || p.id === req.params.slug)
  if (!product) return res.status(404).json({ success: false, data: null, error: 'Ürün bulunamadı' })
  ok(res, product)
})

app.get('/api/products/:slug/related', (req, res) => {
  const all = readJson<Product[]>('products.json')
  const current = all.find((p) => p.slug === req.params.slug || p.id === req.params.slug)
  const related = all.filter((p) => p.id !== current?.id && p.categorySlug === current?.categorySlug).slice(0, 4)
  ok(res, related)
})

app.get('/api/categories', (_req, res) => ok(res, readJson<Category[]>('categories.json')))

app.get('/api/categories/:slug', (req, res) => {
  const cat = readJson<Category[]>('categories.json').find((c) => c.slug === req.params.slug)
  if (!cat) return res.status(404).json({ success: false, data: null, error: 'Kategori bulunamadı' })
  ok(res, cat)
})

app.get('/api/brands', (_req, res) => ok(res, readJson<Brand[]>('brands.json')))

app.get('/api/brands/:slug', (req, res) => {
  const brand = readJson<Brand[]>('brands.json').find((b) => b.slug === req.params.slug)
  if (!brand) return res.status(404).json({ success: false, data: null, error: 'Marka bulunamadı' })
  ok(res, brand)
})

app.get('/api/campaigns', (_req, res) => ok(res, readJson<Campaign[]>('campaigns.json')))
app.get('/api/banners', (_req, res) => ok(res, readJson<HeroBanner[]>('banners.json')))

app.listen(PORT, () => console.log(`Express Katalog API çalışıyor: http://localhost:${PORT}`))