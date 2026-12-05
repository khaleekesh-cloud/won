const sizes = ['XXS', 'XS', 'S', 'S/M', 'M', 'M/L', 'L', 'XL', '1X', '2X', '3X']

export default function WomenProductGrid({ products, savedItems, onToggleSaved, onQuickAdd, gridColumns }) {
  if (!products.length) return <p className="empty-products">No products match those filters.</p>
  return (
    <div className="product-grid" style={{ '--product-columns': gridColumns }}>
      {products.map((product) => {
        const isSaved = savedItems.includes(product.id)
        return (
          <article className="product-card" key={product.id}>
            <div className="product-image-wrap">
              <img className="product-image" src={product.image.startsWith('https://') ? product.image : 'https://images.unsplash.com/' + product.image + '?auto=format&fit=crop&w=900&q=85'} alt={product.name} loading="lazy" />
              {product.newIn && <span className="product-tag">NEW!</span>}
              <button className={isSaved ? 'save-button is-saved' : 'save-button'} onClick={() => onToggleSaved(product.id)} aria-label={isSaved ? 'Remove ' + product.name + ' from wishlist' : 'Add ' + product.name + ' to wishlist'} aria-pressed={isSaved}>♡</button>
              <div className="quick-add-panel"><strong>Add to Bag</strong><div>{sizes.map((size) => <button key={size} onClick={() => onQuickAdd(product, size)}>{size}</button>)}</div></div>
            </div>
            <div className="product-info"><p className="product-name">{product.name}</p><button className="product-heart" aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => onToggleSaved(product.id)}>{isSaved ? '♥' : '♡'}</button></div>
            <div className="product-prices"><strong>₦{product.price.toLocaleString('en-NG')}.00</strong>{product.compareAt && <del>₦{product.compareAt.toLocaleString('en-NG')}.00</del>}</div>
            <div className="product-swatches" aria-label="Available colors"><button style={{ '--swatch': '#171717' }} aria-label="Black" /><button style={{ '--swatch': '#547fae' }} aria-label="Blue" /><button style={{ '--swatch': '#d8c2a7' }} aria-label="Neutral" /></div>
          </article>
        )
      })}
    </div>
  )
}
