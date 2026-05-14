import { SearchBar } from './components/SearchBar'
import { CategoryFilter } from './components/CategoryFilter'
import { SortControl } from './components/SortControl'
import { ProductGrid } from './components/ProductGrid'
import { useQuery } from '@tanstack/react-query'
import { productQueries } from './api/productQueries'
import { useState } from 'react'
import { useDebounce } from './hooks/useDebounce'
import { SortOption } from './types/product'

const PAGE_SIZE = 20

function App() {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sort, setSort] = useState<SortOption>('none');

  const debouncedQuery = useDebounce(query, 300);

  const {
    data: productsData, 
    isLoading: isProductsLoading, 
    error: productsError,
    refetch: refetchProducts
  } = useQuery(productQueries.list({
    skip: page * PAGE_SIZE, 
    limit: PAGE_SIZE,
    query: debouncedQuery,
    category: selectedCategory,
  }));

  const {data: categoriesData} = useQuery(productQueries.category());

  const sortedProducts = [...productsData?.products ?? []].sort((a, b) => {
    if (sort === 'price-asc') {
      return a.price - b.price
    } else if (sort === 'price-desc') {
      return b.price - a.price
    } else if (sort === 'rating-asc') {
      return a.rating - b.rating
    } else if (sort === 'rating-desc') {
      return b.rating - a.rating
    } return 0
  }) ?? []

  const total = productsData?.total ?? 0

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛍 Product Catalog</h1>
        <div className="controls">
          <SearchBar
            value={query}
            onChange={(value) => {
              setQuery(value); 
              setPage(0);
            }}
          />
          <CategoryFilter
            categories={categoriesData ?? []}
            selected={selectedCategory ?? 'all'}
            onChange={(category) => {
              setSelectedCategory(category);
              setPage(0);
            }}
          />
          <SortControl
            value={sort ?? 'none'}
            onChange={setSort}
          />
        </div>
      </header>

      <main>
        <ProductGrid
          products={sortedProducts}
          loading={isProductsLoading}
          error={productsError}
          onRetry={refetchProducts}
        />

        <div className="pagination">
          <button
            className="btn"
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 0 || isProductsLoading}
          >
            이전
          </button>
          <span className="pagination__info">
            {page + 1} / {Math.max(1, Math.ceil(total / PAGE_SIZE))}
          </span>
          <button
            className="btn"
            onClick={() => setPage((p) => p + 1)}
            disabled={(page + 1) * PAGE_SIZE >= total || isProductsLoading}
          >
            다음
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
