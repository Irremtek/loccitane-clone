export type RenderMode = 'SSR' | 'SSG' | 'CSR'

export interface ProductVariant {
  id: string
  label: string
  volume: string
  price: number
  compareAtPrice?: number
  sku: string
  stock: number
}

export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  brand: string
  categorySlug: string
  campaignSlug?: string
  price: number
  compareAtPrice?: number
  rating: number
  reviewCount: number
  badge?: string
  isBestSeller?: boolean
  isNew?: boolean
  images: string[]
  description: string
  ingredients: string
  usage: string
  variants: ProductVariant[]
  tags: string[]
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  image: string
  parentSlug?: string
  productCount: number
}

export interface Brand {
  id: string
  slug: string
  name: string
  origin: string
  tagline: string
  image: string
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  discountText: string
  bannerImage: string
  endsAt: string
}

export interface HeroBanner {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  ctaText: string
  ctaHref: string
  image: string
  theme: 'light' | 'dark'
}

export interface CartItem {
  productId: string
  variantId: string
  slug: string
  name: string
  variantLabel: string
  image: string
  unitPrice: number
  quantity: number
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  neighborhood: string
  street: string
  postalCode: string
  isDefault: boolean
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone?: string
  createdAt: string
}

export interface OrderItem {
  productId: string
  variantId: string
  name: string
  variantLabel: string
  image: string
  unitPrice: number
  quantity: number
}

export interface Order {
  id: string
  userId: string
  orderNumber: string
  status: 'Hazırlanıyor' | 'Kargoda' | 'Teslim Edildi' | 'İptal'
  items: OrderItem[]
  shippingAddress: Address
  shippingMethod: 'standart' | 'hizli' | 'magaza'
  paymentMasked: string
  subtotal: number
  shippingFee: number
  total: number
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  meta?: PaginationMeta
  error?: string
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}
export interface ProductReview {
  id: string;
  productSlug: string;
  author: string;
  rating: number; // 1 - 5
  title: string;
  comment: string;
  createdAt: string; // ISO veya YYYY-MM-DD
  verifiedPurchase?: boolean;
}

export interface ReviewDraft {
  author: string;
  rating: number;
  title: string;
  comment: string;
}