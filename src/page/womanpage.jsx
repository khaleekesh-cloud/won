import { useMemo, useState } from 'react'
import { products } from '../data/product.js'
import WomenCategoryNav from '../component/womencategorynav.jsx'
import WomenFilters, { ProductToolbar } from '../component/womenfilters.jsx'
import WomenProductGrid from '../component/womanproductgrid.jsx'

const categories = ['Dresses', 'Tops', 'Jewelry', 'Accessories', 'Matching Sets', 'Sleepwear', 'Jeans', 'Bottoms', 'Jackets', 'Sweaters', 'Loungewear', 'Jumpsuits', 'Shoes', 'Nova Luxe']
const sizes = ['XXS', 'XS', 'S', 'S/M', 'M', 'M/L', 'L', 'XL', '1X', '2X', '3X']
const colors = [
  { name: 'Black', value: '#171717' }, { name: 'Blue', value: '#547fae' }, { name: 'Red', value: '#bb343a' },
  { name: 'Pink', value: '#e5a9b7' }, { name: 'Cream', value: '#e4d7c7' }, { name: 'Brown', value: '#795b46' },
  { name: 'Gray', value: '#9c9c9c' }, { name: 'Gold', value: '#c9a34c' }, { name: 'White', value: '#fff' },
  { name: 'Yellow', value: '#e2bf36' }, { name: 'Green', value: '#43805a' }, { name: 'Purple', value: '#7754a6' }, { name: 'Orange', value: '#dc7a32' }, { name: 'Silver', value: '#b9bcc2' }, { name: 'Nude', value: '#c9a58f' }, { name: 'Ivory', value: '#f4ecd9' },
]

function WomenPage({ initialCategory = 'New In', onHome }) {
  const [activeNav, setActiveNav] = useState(initialCategory)
  const [sortOrder, setSortOrder] = useState('featured')
  const [gridColumns, setGridColumns] = useState(4)
  const [pageSize, setPageSize] = useState(60)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedSizes, setSelectedSizes] = useState([])
  const [selectedColors, setSelectedColors] = useState([])
  const [holidayOnly, setHolidayOnly] = useState(false)
  const [search, setSearch] = useState('')
  const [savedItems, setSavedItems] = useState([])
  const [cartCount, setCartCount] = useState(0)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const selectNavigation = (item) => {
    setActiveNav(item)
    setSelectedCategories([])
    setHolidayOnly(item === 'Holiday Deals' || item === 'Sale')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      if (activeNav === 'New In' && !product.newIn) return false
      if (activeNav === 'Holiday Deals' || activeNav === 'Sale') {
        if (!product.compareAt) return false
      } else if (activeNav === 'Holiday Shop') {
        if (!product.compareAt || !['Dresses', 'Jumpsuits', 'Matching Sets'].includes(product.category)) return false
      } else if (activeNav === 'Clothing') {
        if (product.category === 'Accessories' || product.category === 'Nova Luxe') return false
      } else if (activeNav === 'Jeans' && product.category !== 'Jeans') return false
      else if (activeNav === 'Loungewear' && !['Loungewear', 'Sleepwear', 'Bottoms'].includes(product.category)) return false
      else if (activeNav === 'Lingerie & Sleep' && product.category !== 'Lingerie & Sleep') return false
      else if (activeNav === 'Formal Shop' && !['Dresses', 'Jumpsuits'].includes(product.category)) return false
      else if (activeNav === 'Nova Luxe' && product.category !== 'Nova Luxe') return false
      else if (activeNav === 'Shoes' && product.category !== 'Shoes') return false
      else if (activeNav !== 'New In' && activeNav !== 'Clothing' && activeNav !== 'Holiday Deals' && activeNav !== 'Holiday Shop' && activeNav !== 'Jeans' && activeNav !== 'Loungewear' && activeNav !== 'Lingerie & Sleep' && activeNav !== 'Formal Shop' && activeNav !== 'Sale' && activeNav !== 'Nova Luxe' && product.category !== activeNav) return false
      if (holidayOnly && !product.compareAt) return false
      if (selectedCategories.length && !selectedCategories.includes(product.category) && !(selectedCategories.includes('Jewelry') && product.category === 'Accessories') && !(selectedCategories.includes('Sleepwear') && product.category === 'Lingerie & Sleep')) return false
      if (selectedSizes.length && !selectedSizes.some((size) => (product.sizes || sizes).includes(size))) return false
      if (selectedColors.length && !selectedColors.includes(product.color)) return false
      if (search && !product.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
    if (sortOrder === 'price-low') result = [...result].sort((a, b) => a.price - b.price)
    if (sortOrder === 'price-high') result = [...result].sort((a, b) => b.price - a.price)
    if (sortOrder === 'newest') result = [...result].sort((a, b) => b.id - a.id)
    return result.slice(0, pageSize)
  }, [activeNav, holidayOnly, selectedCategories, selectedSizes, selectedColors, search, sortOrder, pageSize])

  const toggleValue = (current, value, setValue) => setValue(current.includes(value) ? current.filter((item) => item !== value) : [...current, value])
  const toggleSaved = (id) => setSavedItems((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const hasRefinements = selectedCategories.length || selectedSizes.length || selectedColors.length || holidayOnly || search
  const resultCount = activeNav === 'New In' && !hasRefinements ? 4226 : visibleProducts.length
  const pageTitle = activeNav === 'New In' ? 'NEW ARRIVALS' : activeNav.toUpperCase()

  return (
    <main className="nova-page">
      <div className="promo-bar"><button aria-label="Previous promotion">‹</button><div><strong>Spend ₦187,300 or more to unlock FREE SHIPPING!</strong><button className="promo-shop" onClick={() => selectNavigation('New In')}>Shop New</button></div><button aria-label="Next promotion">›</button></div>
      <header className="site-header">
        <a className="fashionnova-logo" href="#home" aria-label="Fashion Nova home" onClick={(event) => { event.preventDefault(); onHome?.() }}><span>FASHION</span><strong>NOVA</strong></a>
        <nav className="division-nav" aria-label="Shop by division"><a className="division-link is-current" href="#catalog">WOMEN</a><a className="division-link" href="#catalog">PLUS+CURVE</a><a className="division-link" href="#catalog">MEN</a><a className="division-link division-sport" href="#catalog"><small>NEW</small>SPORT</a><a className="division-link" href="#catalog">KIDS</a></nav>
        <label className="header-search"><span className="search-glyph">⌕</span><input aria-label="Search within Women's Clothing" placeholder="Search within Women's Clothing" value={search} onChange={(event) => setSearch(event.target.value)} /><button aria-label="Search">⌕</button></label>
        <div className="header-icons">
          <button className="flag-button" aria-label="Region: Nigeria"><span className="nigeria-flag"><i /></span></button>
          <button aria-label="Recently viewed"><svg viewBox="0 0 24 24"><path d="M4 11a8 8 0 1 1 2.2 5.5"/><path d="M4 5v6h6M12 7v5l3 2"/></svg></button>
          <button aria-label="Account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg></button>
          <button aria-label={'Wishlist, ' + savedItems.length + ' items'}><svg viewBox="0 0 24 24"><path d="M20.8 8.8c0 5.4-8.8 11-8.8 11s-8.8-5.6-8.8-11A4.7 4.7 0 0 1 12 6a4.7 4.7 0 0 1 8.8 2.8Z"/></svg></button>
          <button aria-label={'Shopping bag, ' + cartCount + ' items'}><svg viewBox="0 0 24 24"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span className="cart-count">{cartCount}</span></button>
        </div>
      </header>
      <WomenCategoryNav activeItem={activeNav} onSelect={selectNavigation} />
      <div className="catalog-shell" id="catalog">
        <WomenFilters isOpen={filtersOpen} categories={categories} sizes={sizes} colors={colors} selectedCategories={selectedCategories} onCategoryChange={(value) => toggleValue(selectedCategories, value, setSelectedCategories)} selectedSizes={selectedSizes} onSizeChange={(value) => toggleValue(selectedSizes, value, setSelectedSizes)} selectedColors={selectedColors} onColorChange={(value) => toggleValue(selectedColors, value, setSelectedColors)} holidayOnly={holidayOnly} onHolidayChange={(event) => setHolidayOnly(event.target.checked)} search={search} onSearchChange={setSearch} resultCount={resultCount} />
        <section className="listing-area" aria-label="Women's products">
          <h1 className="listing-title">{pageTitle}</h1>
          <div className="breadcrumb"><a href="#catalog">Women</a><span>›</span><strong>{activeNav === 'New In' ? 'New Arrivals' : activeNav}</strong></div>
          <div className="listing-toolbar"><button className="mobile-filter-toggle" onClick={() => setFiltersOpen((open) => !open)}>{filtersOpen ? 'Close filters' : '☷ Refine by'}</button><ProductToolbar sortOrder={sortOrder} onSortChange={setSortOrder} pageSize={pageSize} onPageSizeChange={setPageSize} gridColumns={gridColumns} onGridColumnsChange={setGridColumns} /></div>
          <WomenProductGrid products={visibleProducts} savedItems={savedItems} onToggleSaved={toggleSaved} onQuickAdd={() => setCartCount((count) => count + 1)} gridColumns={gridColumns} />
        </section>
      </div>
    </main>
  )
}
export default WomenPage

