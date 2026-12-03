import { useMemo, useState, type FormEvent } from 'react'
import { INITIAL_PRODUCTS, type Product, type ProductCategory } from '../../data/products'
import ProductCard from './ProductCard'
import './AddToBasket.css'

const CATEGORIES = ['All', 'Necklace', 'Kaner Dul', 'Clothing', 'Accessories'] as const

const IMAGE_PRESETS: Record<ProductCategory, string> = {
  Necklace: '/products/necklace.jpg',
  'Kaner Dul': '/products/kaner-dul.jpg',
  Clothing: '/products/silk-saree.jpg',
  Accessories: '/products/leather-bag.jpg',
}

export default function AddToBasket() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)

  const [name, setName] = useState('')
  const [price, setPrice] = useState('155')
  const [category, setCategory] = useState<ProductCategory>('Necklace')
  const [imageUrl, setImageUrl] = useState('')
  const [stock, setStock] = useState('8')
  const [description, setDescription] = useState('')

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory
      const matchesSearch =
        !searchQuery.trim() ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [products, selectedCategory, searchQuery])

  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault()
    const parsedPrice = Number(price)
    const parsedStock = Number(stock)
    if (!name.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) return

    const newProduct: Product = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      category,
      price: Math.round(parsedPrice),
      image: imageUrl.trim() || IMAGE_PRESETS[category],
      badge: 'Live Added',
      rating: '5.0',
      description:
        description.trim() ||
        'Boutique jewelry & apparel piece crafted for everyday elegance.',
      stock: Number.isNaN(parsedStock) || parsedStock < 1 ? 5 : Math.round(parsedStock),
    }

    setProducts((prev) => [newProduct, ...prev])
    setSelectedCategory('All')
    setName('')
    setImageUrl('')
    setDescription('')
    setShowAddForm(false)
  }

  return (
    <section className="add-to-basket-page">
      <div className="add-to-basket-inner">
        <div className="store-header-row">
          <div className="store-header-copy">
            <p className="store-eyebrow">Jewelry &amp; Apparel Collection</p>
            <h1 className="store-title">
              Necklaces, Kaner Dul &amp; Boutique Clothing.
            </h1>
            <p className="store-subtitle">
              Click &ldquo;Add to Cart&rdquo; on any item to watch its photo fly
              in an arc directly to the cart box in the navbar.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="store-toggle-create-btn"
          >
            {showAddForm ? 'Close Product Form' : '+ Add Live Product'}
          </button>
        </div>

        {showAddForm && (
          <form onSubmit={handleCreateProduct} className="store-create-form">
            <div className="store-form-field">
              <label className="store-form-label" htmlFor="prod-name">
                Product Name
              </label>
              <input
                id="prod-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Kundan Gold Kaner Dul"
                className="store-form-input"
              />
            </div>

            <div className="store-form-field">
              <label className="store-form-label" htmlFor="prod-cat">
                Category
              </label>
              <select
                id="prod-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="store-form-input"
              >
                <option value="Necklace">Necklace</option>
                <option value="Kaner Dul">Kaner Dul</option>
                <option value="Clothing">Clothing</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>

            <div className="store-form-field">
              <label className="store-form-label" htmlFor="prod-price">
                Price ($)
              </label>
              <input
                id="prod-price"
                type="number"
                min="1"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="store-form-input"
              />
            </div>

            <div className="store-form-field">
              <label className="store-form-label" htmlFor="prod-stock">
                Stock
              </label>
              <input
                id="prod-stock"
                type="number"
                min="1"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="store-form-input"
              />
            </div>

            <div className="store-form-field">
              <label className="store-form-label" htmlFor="prod-img">
                Image URL (optional)
              </label>
              <input
                id="prod-img"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Uses category photo"
                className="store-form-input"
              />
            </div>

            <div className="store-form-field is-wide">
              <label className="store-form-label" htmlFor="prod-desc">
                Short Description
              </label>
              <input
                id="prod-desc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional description..."
                className="store-form-input"
              />
            </div>

            <button type="submit" className="store-create-submit">
              Create Card
            </button>
          </form>
        )}

        <div className="store-controls-row">
          <div className="store-filter-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`store-filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search necklaces, kaner dul, sarees..."
            aria-label="Search products"
            className="store-search-input"
          />
        </div>

        {filteredProducts.length === 0 ? (
          <div className="store-empty-msg">
            No products match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="store-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
