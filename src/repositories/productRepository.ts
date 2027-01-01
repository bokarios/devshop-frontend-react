import apiClient from "../plugins/apiClient"

const api = {
  allProducts(sort: string) {
    const order = sort === "new first" ? "asc" : "desc"
    return apiClient.get(`products?limit=65&sortBy=id&order=${order}`)
  },

  categoryProducts(sort: string, category: string) {
    const order = sort === "new first" ? "asc" : "desc"
    return apiClient.get(
      `products/category/${category}?sortBy=id&order=${order}`,
    )
  },

  oneProduct(id: number) {
    return apiClient.get("products/" + id)
  },

  featuredAPi() {
    return apiClient.get("products?limit=5")
  },

  allCategories() {
    return apiClient.get("products/categories")
  },
}

export default api
