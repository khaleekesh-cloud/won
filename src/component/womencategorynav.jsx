const navItems = ['New In', 'Clothing', 'Holiday Deals', 'Jeans']

export default function WomenCategoryNav({ activeItem, onSelect }) {
  return (
    <nav className="category-nav" aria-label="Women's clothing categories">
      {navItems.map((item) => (
        <button
          type="button"
          key={item}
          className={(activeItem === item ? 'category-link is-active ' : 'category-link ') + (item === 'Holiday Deals' ? 'category-sale' : '')}
          onClick={() => onSelect(item)}
          aria-current={activeItem === item ? 'page' : undefined}
        >
          {item}
        </button>
      ))}
    </nav>
  )
}
