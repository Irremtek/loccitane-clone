import { useRuntimeConfig } from 'nuxt/app'
import { $fetch } from 'ofetch'
import type { ApiResponse, Category, HeroBanner, Product } from '../types'

export const useProducts = () => {
  const config = useRuntimeConfig()
  const baseUrl = (config.public.apiBaseUrl as string) || 'http://localhost:3001/api'

  const fetchProducts = async (params: Record<string, string | number> = {}) => {
    return await $fetch<ApiResponse<Product[]>>(`${baseUrl}/products`, { query: params })
  }

  const fetchProductBySlug = async (slug: string) => {
    return await $fetch<ApiResponse<Product>>(`${baseUrl}/products/${slug}`)
  }

  const fetchCategories = async () => {
    return await $fetch<ApiResponse<Category[]>>(`${baseUrl}/categories`)
  }

  const fetchBanners = async () => {
    return await $fetch<ApiResponse<HeroBanner[]>>(`${baseUrl}/banners`)
  }

  return { fetchProducts, fetchProductBySlug, fetchCategories, fetchBanners }
}