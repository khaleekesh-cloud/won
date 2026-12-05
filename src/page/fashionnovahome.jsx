const shopLinks = ['New In', 'Clothing', 'Holiday Deals', 'Holiday Shop', 'Jeans', 'Dresses', 'Matching Sets', 'Tops', 'Loungewear', 'Jackets', 'Sweaters', 'Shoes', 'Formal Shop', 'Jumpsuits', 'Bottoms', 'Lingerie & Sleep', 'Accessories', 'Sale', 'Nova Luxe']
const trendCards = [
  { title: 'Fabric Studio: Second Skin', image: '/trend-fabric-studio.jpg', category: 'Tops' },
  { title: 'Sag Energy', image: '/trend-sag-energy.jpg', category: 'Dresses' },
  { title: 'Holiday Hues', image: '/trend-holiday-hues.jpg', category: 'Holiday Shop' },
  { title: "You’re Invited", image: '/trend-youre-invited.jpg', category: 'Formal Shop' },
]

function FashionNovaLogo({ onClick }) {
  return (
    <a className="home-fashionnova-logo" href="#home" aria-label="Fashion Nova home" onClick={(event) => { event.preventDefault(); onClick() }}>
      <span>FASHION</span><strong>NOVA</strong>
    </a>
  )
}

export default function FashionNovaHome({ onBrowse }) {
  return (
    <main className="nova-home" id="home">
      <header className="home-header">
        <div className="home-brand-row">
          <FashionNovaLogo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          <nav className="home-division-nav" aria-label="Shop by division">
            <button className="home-division active" onClick={() => onBrowse('New In')}>WOMEN</button>
            <button className="home-division" onClick={() => onBrowse('Clothing')}>PLUS+CURVE</button>
            <button className="home-division" onClick={() => onBrowse('New In')}>MEN</button>
            <button className="home-division home-sport" onClick={() => onBrowse('New In')}><small>NEW</small>SPORT</button>
            <button className="home-division" onClick={() => onBrowse('New In')}>KIDS</button>
          </nav>
          <label className="home-search"><span aria-hidden="true">⌕</span><input aria-label="Search within Women's Clothing" placeholder="Search within Women's Clothing" /><span className="home-camera" aria-hidden="true">⌖</span></label>
          <div className="home-header-icons" aria-label="Shopping shortcuts"><span aria-label="Nigeria">🇳🇬</span><span aria-label="Recently viewed">◷</span><span aria-label="Account">♙</span><span aria-label="Wishlist">♡</span><span aria-label="Shopping bag">♧</span></div>
        </div>
        <nav className="home-category-nav" aria-label="Shop categories">
          {shopLinks.map((item) => (
            <button key={item} className={(item === 'Holiday Deals' || item === 'Sale' ? 'home-category sale' : 'home-category')} onClick={() => onBrowse(item === 'Sale' ? 'Holiday Deals' : item)}>{item}</button>
          ))}
        </nav>
      </header>

      <button className="home-promo" onClick={() => onBrowse('Holiday Deals')} aria-label="Shop the promotion">
        <span>15% OFF $99+ ORDERS CODE: WINTER15</span><strong>SHOP NOW <b aria-hidden="true">›</b></strong>
      </button>

      <a className="home-hero" href="#catalog" aria-label="Shop the holiday sale" onClick={(event) => { event.preventDefault(); onBrowse('Holiday Deals') }}>
        <img src="/fashionnova-home-hero.png" alt="Fashion Nova holiday sale: up to 80% off sitewide" />
      </a>

      <section className="trend-report" aria-labelledby="trend-report-title">
        <h1 id="trend-report-title">THE TREND REPORT</h1>
        <div className="trend-card-grid">
          {trendCards.map((card) => (
            <button className="trend-card" key={card.title} onClick={() => onBrowse(card.category)} aria-label={'Shop ' + card.title}>
              <img src={card.image} alt="" />
              <span>{card.title}<b aria-hidden="true">›</b></span>
            </button>
          ))}
        </div>
      </section>

      <a className="main-event-banner" href="#catalog" aria-label="Shop The Main Event" onClick={(event) => { event.preventDefault(); onBrowse('Formal Shop') }}>
        <img src="/fashionnova-main-event.jpg" alt="The Main Event — for moments worth dressing up for. Shop now." />
      </a>

      <section className="shop-by-brand" aria-labelledby="shop-by-brand-title">
        <h2 id="shop-by-brand-title">SHOP BY BRAND</h2>
        <div className="brand-card-grid">
          <button className="brand-card" onClick={() => onBrowse('New In')} aria-label="Shop Nova Men"><img src="/brand-novamen.jpg" alt="Nova Men" /></button>
          <button className="brand-card" onClick={() => onBrowse('New In')} aria-label="Shop Nova"><img src="/brand-nova.jpg" alt="Nova" /></button>
          <button className="brand-card" onClick={() => onBrowse('Clothing')} aria-label="Shop Nova Curve"><img src="/brand-novacurve.jpg" alt="Nova Curve" /></button>
          <button className="brand-card" onClick={() => onBrowse('New In')} aria-label="Shop Nova Kids"><img src="/brand-novakids.jpg" alt="Nova Kids" /></button>
          <button className="brand-card" onClick={() => onBrowse('Matching Sets')} aria-label="Shop Nova Sculpt"><img src="/brand-novasculpt.jpg" alt="Nova Sculpt" /></button>
          <button className="brand-card" onClick={() => onBrowse('Nova Luxe')} aria-label="Shop Nova Luxe"><img src="/brand-novaluxe.jpg" alt="Nova Luxe" /></button>
        </div>
      </section>

      <a className="accessories-banner" href="#catalog" aria-label="Shop accessories" onClick={(event) => { event.preventDefault(); onBrowse('Accessories') }}>
        <img src="/fashionnova-accessories-banner.jpg" alt="Silver accessories: a handbag and heels" />
      </a>

      <a className="gifting-banner" href="#catalog" aria-label="Shop the holiday gift collection" onClick={(event) => { event.preventDefault(); onBrowse('Holiday Shop') }}>
        <img src="/fashionnova-gifting-banner.jpg" alt="Holiday Shop: The Art of Gifting. Shop now." />
      </a>

      <section className="shop-by-category" aria-labelledby="shop-by-category-title">
        <h2 id="shop-by-category-title">SHOP BY CATEGORY</h2>
        <div className="category-card-grid">
          <button className="category-card category-card-dresses" onClick={() => onBrowse('Dresses')} aria-label="Shop Dresses"><img src="/category-dresses.jpg" alt="" /><span>Dresses</span></button>
          <button className="category-card category-card-matching" onClick={() => onBrowse('Matching Sets')} aria-label="Shop Matching Sets"><img src="/category-matching-sets.jpg" alt="" /><span>Matching Sets</span></button>
          <button className="category-card category-card-bottoms" onClick={() => onBrowse('Bottoms')} aria-label="Shop Bottoms"><img src="/category-bottoms.jpg" alt="" /><span>Bottoms</span></button>
          <button className="category-card category-card-sweaters" onClick={() => onBrowse('Sweaters')} aria-label="Shop Sweaters"><img src="/category-sweaters.jpg" alt="" /><span>Sweaters</span></button>
          <button className="category-card category-card-tops" onClick={() => onBrowse('Tops')} aria-label="Shop Tops"><img src="/category-tops.jpg" alt="" /><span>Tops</span></button>
          <button className="category-card category-card-shoes" onClick={() => onBrowse('Shoes')} aria-label="Shop Shoes"><img src="/category-shoes.jpg" alt="" /><span>Shoes</span></button>
          <button className="category-card category-card-cold" onClick={() => onBrowse('Accessories')} aria-label="Shop Cold Weather Accessories"><img src="/category-cold-weather.jpg" alt="" /><span>Cold Weather Accessories</span></button>
        </div>
      </section>

      <section className="sale-feature" aria-label="60 to 80 percent off sale">
        <div>60-80% OFF SALE</div>
        <button onClick={() => onBrowse('Holiday Deals')}>SHOP NOW</button>
      </section>

      <section className="shop-latest" aria-labelledby="shop-latest-title">
        <h2 id="shop-latest-title">SHOP THE LATEST</h2>
        <div className="latest-shortcuts" aria-label="Shop latest collections">
          <button className="is-selected" onClick={() => onBrowse('New In')}><span aria-hidden="true">✦</span> For You</button>
          <button onClick={() => onBrowse('New In')}>New In</button>
          <button onClick={() => onBrowse('Holiday Deals')}>Sale</button>
          <button onClick={() => onBrowse('Dresses')}>Dresses</button>
          <button onClick={() => onBrowse('Jeans')}>Jeans</button>
          <button onClick={() => onBrowse('Matching Sets')}>Sets</button>
        </div>
        <div className="latest-product-grid">
          <button className="latest-product-card" onClick={() => onBrowse('New In')} aria-label="Shop new arrivals">
            <img src="/latest-for-you-1.jpg" alt="Model wearing a brown jacket with jeans" />
            <span className="latest-badge">NEW!</span>
          </button>
          <button className="latest-product-card" onClick={() => onBrowse('Holiday Deals')} aria-label="Shop sale">
            <img src="/latest-for-you-2.jpg" alt="Model wearing a pink jacket with jeans" />
            <span className="latest-badge sale-badge">40% OFF</span>
          </button>
          <button className="latest-product-card" onClick={() => onBrowse('New In')} aria-label="Shop new arrivals">
            <img src="/latest-for-you-3.jpg" alt="Model wearing a gray top with black jeans" />
            <span className="latest-badge">NEW!</span>
          </button>
          <button className="latest-product-card" onClick={() => onBrowse('Jeans')} aria-label="Shop jeans">
            <img src="/latest-for-you-4.jpg" alt="Model wearing a white top with jeans" />
            <span className="latest-badge">NEW!</span>
          </button>
        </div>
        <div className="follow-product-grid">
          <article className="follow-product-card">
            <div className="follow-product-image">
              <img src="/latest-follow-1.jpg" alt="Light wash embellished wide-leg jeans" />
              <span className="follow-badge">NEW!</span>
            </div>
            <div className="follow-product-info">
              <span className="follow-product-name">Ms. Fancy Pants High Rise Stretch Embellished Wide Leg...</span>
              <span className="follow-heart" aria-hidden="true">♡</span>
            </div>
            <p className="follow-prices"><strong>₦42,400.00</strong><del>₦60,500.00</del></p>
          </article>
          <article className="follow-product-card">
            <div className="follow-product-image"><img src="/latest-follow-2.jpg" alt="Isla sculpting skinny jeans" /></div>
            <div className="follow-product-info">
              <span className="follow-product-name">Isla Sculpting Skinny Jeans</span>
              <span className="follow-heart" aria-hidden="true">♡</span>
            </div>
            <p className="follow-prices"><strong>₦27,300.00</strong><del>₦37,900.00</del></p>
            <p className="follow-sale-note">Holiday Deals Starting at $4 USD! Prices as Marked</p>
          </article>
          <article className="follow-product-card">
            <div className="follow-product-image">
              <img src="/latest-follow-3.jpg" alt="Classic compression high-rise skinny jeans" />
              <span className="follow-badge">NEW!</span>
            </div>
            <div className="follow-product-info">
              <span className="follow-product-name">Classic Compression Booty Shaping High Rise Skinny Jeans</span>
              <span className="follow-heart" aria-hidden="true">♡</span>
            </div>
            <p className="follow-prices"><strong>₦28,800.00</strong><del>₦40,900.00</del></p>
            <div className="follow-swatches" aria-label="Available colors"><i /><i /><i /></div>
          </article>
          <article className="follow-product-card">
            <div className="follow-product-image"><img src="/latest-follow-4.jpg" alt="Classic compression skinny jeans styled with a corset top" /></div>
            <div className="follow-product-info">
              <span className="follow-product-name">Classic Compression Booty Shaping High Rise Skinny Jeans</span>
              <span className="follow-heart" aria-hidden="true">♡</span>
            </div>
            <p className="follow-prices"><strong>₦28,800.00</strong><del>₦40,900.00</del></p>
            <div className="follow-swatches" aria-label="Available colors"><i /><i /><i /></div>
          </article>
        </div>
      </section>

      <footer className="nova-footer">
        <div className="footer-main">
          <section className="footer-apps" aria-labelledby="footer-apps-title">
            <h2 id="footer-apps-title">SHOP FASTER WITH THE APP</h2>
            <div className="footer-store-buttons">
              <a href="#app-store" onClick={(event) => event.preventDefault()} aria-label="Download on the App Store">
                <span aria-hidden="true">●</span><span><small>Download on the</small><strong>App Store</strong></span>
              </a>
              <a href="#google-play" onClick={(event) => event.preventDefault()} aria-label="Get it on Google Play">
                <span aria-hidden="true">▶</span><span><small>GET IT ON</small><strong>Google Play</strong></span>
              </a>
            </div>
          </section>

          <FooterLinkGroup title="HELP" links={['Help Center', 'Track Order', 'Shipping Info', 'Returns', 'Contact Us']} />
          <FooterLinkGroup title="COMPANY" links={['Careers', 'About', 'Stores', 'Ambassador Program']} />
          <FooterLinkGroup title="QUICK LINKS" links={['Blog', 'Size Guide', 'Sitemap', 'Gift Cards', 'Check Gift Card Balance']} />

          <section className="footer-signup" aria-labelledby="footer-signup-title">
            <h2 id="footer-signup-title">SIGN UP FOR DISCOUNTS + UPDATES</h2>
            <form onSubmit={(event) => event.preventDefault()}>
              <input aria-label="Phone number or email" placeholder="Phone Number or Email" />
              <button type="submit" aria-label="Submit signup">›</button>
            </form>
            <p>By signing up for email, you agree to Fashion Nova’s <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.</p>
            <p>By signing up via text, you agree to receive recurring automated promotional and personalized marketing messages. Consent is not a condition of purchase. Reply HELP for help and STOP to cancel. Msg frequency varies. Msg and data rates may apply.</p>
            <nav className="footer-socials" aria-label="Social media">
              <a href="#instagram" aria-label="Instagram">◎</a><a href="#tiktok" aria-label="TikTok">♪</a><a href="#youtube" aria-label="YouTube">▶</a><a href="#snapchat" aria-label="Snapchat">♟</a><a href="#facebook" aria-label="Facebook">f</a><a href="#pinterest" aria-label="Pinterest">℗</a>
            </nav>
          </section>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Fashion Nova, LLC All Rights Reserved</span>
          <nav aria-label="Legal links">
            <a href="#promo-terms">Promo T&amp;Cs</a><a href="#privacy">Privacy Policy</a><a href="#terms">Terms of Service</a><a href="#supply-chain">CA Supply Chains Act</a><a href="#privacy-choices">Your privacy choices</a>
          </nav>
        </div>
      </footer>
    </main>
  )
}

function FooterLinkGroup({ title, links }) {
  return (
    <nav className="footer-link-group" aria-label={title}>
      <h2>{title}</h2>
      {links.map((link) => <a href={'#' + link.toLowerCase().replaceAll(' ', '-')} key={link}>{link}</a>)}
    </nav>
  )
}








