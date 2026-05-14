import { queryOptions } from "@tanstack/react-query"
import { fetchCategories, fetchProducts, FetchProductsParams } from "./products"

export const productQueries = {
  all: () => ['products'],
  list: (param: FetchProductsParams) => {
    return queryOptions({
      queryKey: [...productQueries.all(), 'list', param],
      queryFn: () => fetchProducts(param)
    })  
  },
  category: () => {
    return queryOptions({
      queryKey: [...productQueries.all(), 'category'],
      queryFn: () => fetchCategories()
    })
  }
}