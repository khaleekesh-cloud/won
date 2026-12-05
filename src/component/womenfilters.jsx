import { useState } from 'react'

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return <section className="filter-section"><button className="filter-section-title" onClick={() => setOpen((value) => !value)} aria-expanded={open}><span>{title}</span><span className="filter-minus">{open ? '−' : '+'}</span></button>{open && <div className="filter-section-content">{children}</div>}</section>
}

export default function WomenFilters({
  isOpen, categories, sizes, colors, selectedCategories, onCategoryChange,
  selectedSizes, onSizeChange, selectedColors, onColorChange,
  holidayOnly, onHolidayChange, search, onSearchChange, resultCount,
}) {
  const [showAllCategories, setShowAllCategories] = useState(false)
  const visibleCategories = showAllCategories ? categories : categories.slice(0, 7)
  return (
    <aside className={isOpen ? 'filter-sidebar is-open' : 'filter-sidebar'} aria-label="Refine products">
      <div className="filter-heading"><strong>Refine by</strong><span>{resultCount.toLocaleString()} products</span></div>
      <label className="sidebar-search"><span>⌕</span><input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search within New Arrivals" aria-label="Search within New Arrivals" /></label>
      <FilterSection title="Holiday Deals"><label className="checkbox-row"><input type="checkbox" checked={holidayOnly} onChange={onHolidayChange} /><span>Shop Deals</span></label></FilterSection>
      <FilterSection title="Category">
        {visibleCategories.map((category) => <label className="checkbox-row" key={category}><input type="checkbox" checked={selectedCategories.includes(category)} onChange={() => onCategoryChange(category)} /><span>{category}</span></label>)}
        {categories.length > 7 && <button className="view-more-filter" onClick={() => setShowAllCategories((value) => !value)}>{showAllCategories ? 'View Less' : 'View More'}</button>}
      </FilterSection>
      <FilterSection title="Size"><div className="size-options">{sizes.map((size) => <button key={size} type="button" className={selectedSizes.includes(size) ? 'size-chip selected' : 'size-chip'} onClick={() => onSizeChange(size)} aria-pressed={selectedSizes.includes(size)}>{size}</button>)}</div><button className="view-more-filter">View More</button></FilterSection>
      <FilterSection title="Colors"><div className="color-options">{colors.map((color) => <button key={color.name} type="button" className={selectedColors.includes(color.name) ? 'color-chip selected' : 'color-chip'} style={{ '--swatch': color.value }} title={color.name} aria-label={'Filter color ' + color.name} aria-pressed={selectedColors.includes(color.name)} onClick={() => onColorChange(color.name)} />)}</div></FilterSection>
      <FilterSection title="Price"><div className="price-range"><span>₦0</span><span>₦120,000+</span></div><input className="price-slider" type="range" min="0" max="120000" defaultValue="120000" aria-label="Maximum price" /></FilterSection>
    </aside>
  )
}

export function ProductToolbar({ sortOrder, onSortChange, pageSize, onPageSizeChange, gridColumns, onGridColumnsChange }) {
  return (
    <div className="product-toolbar">
      <label className="sort-control"><span>Sort by</span><select value={sortOrder} onChange={(event) => onSortChange(event.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="newest">Newest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label>
      <div className="show-control"><span>Show</span>{[60, 120].map((value) => <button key={value} className={pageSize === value ? 'show-option selected' : 'show-option'} onClick={() => onPageSizeChange(value)}>{value}</button>)}</div>
      <div className="grid-controls" aria-label="Product grid columns">{[3, 4, 5].map((value) => <button key={value} className={gridColumns === value ? 'grid-option selected' : 'grid-option'} aria-label={'Show ' + value + ' columns'} aria-pressed={gridColumns === value} onClick={() => onGridColumnsChange(value)}><span style={{ '--bars': value }} /></button>)}</div>
    </div>
  )
}
