import './App.css'
import { useState } from 'react'
import WomenPage from './page/womanpage.jsx'
import FashionNovaHome from './page/fashionnovahome.jsx'

export default function App() {
  const [page, setPage] = useState('home')
  const [catalogCategory, setCatalogCategory] = useState('New In')

  const openCatalog = (category = 'New In') => {
    setCatalogCategory(category)
    setPage('catalog')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openHome = () => {
    setPage('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return page === 'home'
    ? <FashionNovaHome onBrowse={openCatalog} />
    : <WomenPage key={catalogCategory} initialCategory={catalogCategory} onHome={openHome} />
}

