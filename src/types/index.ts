export interface ProductType {
  id: number
  title: string
  description: string
  category: string
  brand: string
  images: string[]
  price: number
  rating: number
  reviews: {
    reviewerName: string
    reviewerEmail: string
    date: string
    comment: string
    rating: number
  }[]
}

export interface CategoryType {
  slug: string
  name: string
  url: string
}
