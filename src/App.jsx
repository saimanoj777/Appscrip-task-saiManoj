import { useEffect, useState } from 'react';
import { Heart, Search, User, ShoppingCart, Star, Filter, ChevronDown, X, Menu } from 'lucide-react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [expandedFilters, setExpandedFilters] = useState({
    category: false,
    price: false,
    rating: false,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitable: false,
    material: false,
    pattern: false
  });

  // Custom filter states
  const [selectedOccasion, setSelectedOccasion] = useState([]);
  const [selectedWork, setSelectedWork] = useState([]);
  const [selectedFabric, setSelectedFabric] = useState([]);
  const [selectedSegment, setSelectedSegment] = useState([]);
  const [selectedSuitable, setSelectedSuitable] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState([]);
  const [selectedPattern, setSelectedPattern] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        // Random badges: NEW for first 5, SALE for next 5
        const updatedData = data.map((product, index) => ({
          ...product,
          badge: index < 5 ? 'NEW' : index < 10 ? 'SALE' : null,
        }));
        setProducts(updatedData);
        setFilteredProducts(updatedData);
      })
      .catch((err) => console.error('Error fetching products:', err));
  }, []);

  useEffect(() => {
    let result = [...products];
    
    // Filter by category
    if (selectedCategory.length > 0) {
      result = result.filter(product => 
        selectedCategory.some(cat => 
          product.category.toLowerCase().includes(cat.toLowerCase())
        )
      );
    }
    
    // Filter by price range
    result = result.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );
    
    // Filter by ratings
    if (selectedRatings.length > 0) {
      result = result.filter(product => 
        selectedRatings.includes(Math.floor(product.rating?.rate || 0))
      );
    }
    
    // Sort products
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case 'name':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        // Default sorting (by id)
        result.sort((a, b) => a.id - b.id);
    }
    
    setFilteredProducts(result);
  }, [selectedCategory, sortBy, products, priceRange, selectedRatings]);

  // Get unique categories
  const categories = [...new Set(products.map(product => product.category))];

  // Handle category filter
  const toggleCategoryFilter = (category) => {
    if (selectedCategory.includes(category)) {
      setSelectedCategory(selectedCategory.filter(cat => cat !== category));
    } else {
      setSelectedCategory([...selectedCategory, category]);
    }
  };

  // Handle rating filter
  const toggleRatingFilter = (rating) => {
    if (selectedRatings.includes(rating)) {
      setSelectedRatings(selectedRatings.filter(r => r !== rating));
    } else {
      setSelectedRatings([...selectedRatings, rating]);
    }
  };

  // Handle custom filter toggles
  const toggleFilterOption = (filterType, value) => {
    const setters = {
      occasion: setSelectedOccasion,
      work: setSelectedWork,
      fabric: setSelectedFabric,
      segment: setSelectedSegment,
      suitable: setSelectedSuitable,
      material: setSelectedMaterial,
      pattern: setSelectedPattern
    };
    
    const currentValues = {
      occasion: selectedOccasion,
      work: selectedWork,
      fabric: selectedFabric,
      segment: selectedSegment,
      suitable: selectedSuitable,
      material: selectedMaterial,
      pattern: selectedPattern
    };
    
    const current = currentValues[filterType];
    const setter = setters[filterType];
    
    if (current.includes(value)) {
      setter(current.filter(item => item !== value));
    } else {
      setter([...current, value]);
    }
  };

  // Toggle filter section expansion
  const toggleFilterSection = (section) => {
    setExpandedFilters(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategory([]);
    setPriceRange([0, 500]);
    setSelectedRatings([]);
    setSelectedOccasion([]);
    setSelectedWork([]);
    setSelectedFabric([]);
    setSelectedSegment([]);
    setSelectedSuitable([]);
    setSelectedMaterial([]);
    setSelectedPattern([]);
    setSortBy('default');
  };

  // Remove individual filter
  const removeCategoryFilter = (category) => {
    setSelectedCategory(selectedCategory.filter(cat => cat !== category));
  };

  const removePriceFilter = () => {
    setPriceRange([0, 500]);
  };

  const removeRatingFilter = (rating) => {
    setSelectedRatings(selectedRatings.filter(r => r !== rating));
  };

  // Sample data for custom filters
  const occasionOptions = ['Casual', 'Formal', 'Party', 'Wedding', 'Festival'];
  const workOptions = ['Office', 'Outdoor', 'Travel', 'Home', 'Sports'];
  const fabricOptions = ['Cotton', 'Silk', 'Linen', 'Denim', 'Wool'];
  const segmentOptions = ['Premium', 'Mid-range', 'Budget', 'Luxury'];
  const suitableOptions = ['Men', 'Women', 'Kids', 'Unisex'];
  const materialOptions = ['Organic', 'Synthetic', 'Natural', 'Recycled'];
  const patternOptions = ['Solid', 'Striped', 'Floral', 'Geometric', 'Polka Dot'];

  return (
    <div className="app">
      <header className="header">
        <div className="logo">Appscrip Store</div>
        <nav className="nav">
          <a href="#" className="nav-link">SHOP</a>
          <a href="#" className="nav-link">SKILLS</a>
          <a href="#" className="nav-link">STORIES</a>
          <a href="#" className="nav-link">ABOUT</a>
          <a href="#" className="nav-link">CONTACT US</a>
        </nav>
        <div className="header-icons">
          <button className="icon-button">
            <Search size={20} />
          </button>
          <button className="icon-button">
            <User size={20} />
          </button>
          <button className="icon-button cart-icon">
            <ShoppingCart size={20} />
            <span className="cart-badge">0</span>
          </button>
          <button 
            className="mobile-filter-button" 
            onClick={() => setShowMobileFilters(true)}
          >
            <Filter size={20} />
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">DISCOVER OUR PRODUCTS</h1>
          <p className="hero-subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <button className="hero-button">SHOP NOW</button>
        </div>
      </section>

      <main className="product-section">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <div className="filters">
            <button 
              className="toggle-sidebar" 
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            
            <div className="sort-container">
              <select 
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Active Filters Display */}
        {(selectedCategory.length > 0 || priceRange[0] > 0 || priceRange[1] < 500 || selectedRatings.length > 0) && (
          <div className="active-filters">
            <span className="filters-label">Active filters:</span>
            {selectedCategory.map(category => (
              <div key={category} className="filter-tag">
                {category}
                <button onClick={() => removeCategoryFilter(category)}><X size={14} /></button>
              </div>
            ))}
            {(priceRange[0] > 0 || priceRange[1] < 500) && (
              <div className="filter-tag">
                ${priceRange[0]} - ${priceRange[1]}
                <button onClick={removePriceFilter}><X size={14} /></button>
              </div>
            )}
            {selectedRatings.map(rating => (
              <div key={rating} className="filter-tag">
                {rating}+ stars
                <button onClick={() => removeRatingFilter(rating)}><X size={14} /></button>
              </div>
            ))}
            <button className="clear-all" onClick={resetFilters}>Clear all</button>
          </div>
        )}
        
        <div className="content-wrapper">
          {/* Left Sidebar Filter */}
          {showFilters && (
            <div className="filter-sidebar">
              <div className="sidebar-header">
                <h3>Filters</h3>
                <button className="close-sidebar" onClick={() => setShowFilters(false)}>
                  <X size={20} />
                </button>
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('category')}
                >
                  <h4>Categories</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.category ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.category && (
                  <div className="filter-options">
                    {categories.map(category => (
                      <div key={category} className="filter-option">
                        <input
                          type="checkbox"
                          id={`category-${category}`}
                          checked={selectedCategory.includes(category)}
                          onChange={() => toggleCategoryFilter(category)}
                        />
                        <label htmlFor={`category-${category}`}>
                          {category}
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('price')}
                >
                  <h4>Price Range</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.price ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.price && (
                  <div className="filter-options">
                    <div className="price-inputs">
                      <input 
                        type="number" 
                        placeholder="Min" 
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      />
                      <span>-</span>
                      <input 
                        type="number" 
                        placeholder="Max" 
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('rating')}
                >
                  <h4>Rating</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.rating ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.rating && (
                  <div className="filter-options">
                    {[4, 3, 2, 1].map(rating => (
                      <div key={rating} className="filter-option">
                        <input
                          type="checkbox"
                          id={`rating-${rating}`}
                          checked={selectedRatings.includes(rating)}
                          onChange={() => toggleRatingFilter(rating)}
                        />
                        <label htmlFor={`rating-${rating}`} className="rating-label">
                          <div className="stars">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                size={14} 
                                className={i < rating ? 'star filled' : 'star'} 
                                fill={i < rating ? 'currentColor' : 'none'}
                              />
                            ))}
                            <span>& Up</span>
                          </div>
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('occasion')}
                >
                  <h4>Occasion</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.occasion ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.occasion && (
                  <div className="filter-options">
                    {occasionOptions.map(option => (
                      <div key={option} className="filter-option">
                        <input
                          type="checkbox"
                          id={`occasion-${option}`}
                          checked={selectedOccasion.includes(option)}
                          onChange={() => toggleFilterOption('occasion', option)}
                        />
                        <label htmlFor={`occasion-${option}`}>{option}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('work')}
                >
                  <h4>Work</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.work ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.work && (
                  <div className="filter-options">
                    {workOptions.map(option => (
                      <div key={option} className="filter-option">
                        <input
                          type="checkbox"
                          id={`work-${option}`}
                          checked={selectedWork.includes(option)}
                          onChange={() => toggleFilterOption('work', option)}
                        />
                        <label htmlFor={`work-${option}`}>{option}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('fabric')}
                >
                  <h4>Fabric</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.fabric ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.fabric && (
                  <div className="filter-options">
                    {fabricOptions.map(option => (
                      <div key={option} className="filter-option">
                        <input
                          type="checkbox"
                          id={`fabric-${option}`}
                          checked={selectedFabric.includes(option)}
                          onChange={() => toggleFilterOption('fabric', option)}
                        />
                        <label htmlFor={`fabric-${option}`}>{option}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('segment')}
                >
                  <h4>Segment</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.segment ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.segment && (
                  <div className="filter-options">
                    {segmentOptions.map(option => (
                      <div key={option} className="filter-option">
                        <input
                          type="checkbox"
                          id={`segment-${option}`}
                          checked={selectedSegment.includes(option)}
                          onChange={() => toggleFilterOption('segment', option)}
                        />
                        <label htmlFor={`segment-${option}`}>{option}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('suitable')}
                >
                  <h4>Suitable For</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.suitable ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.suitable && (
                  <div className="filter-options">
                    {suitableOptions.map(option => (
                      <div key={option} className="filter-option">
                        <input
                          type="checkbox"
                          id={`suitable-${option}`}
                          checked={selectedSuitable.includes(option)}
                          onChange={() => toggleFilterOption('suitable', option)}
                        />
                        <label htmlFor={`suitable-${option}`}>{option}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('material')}
                >
                  <h4>Raw Materials</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.material ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.material && (
                  <div className="filter-options">
                    {materialOptions.map(option => (
                      <div key={option} className="filter-option">
                        <input
                          type="checkbox"
                          id={`material-${option}`}
                          checked={selectedMaterial.includes(option)}
                          onChange={() => toggleFilterOption('material', option)}
                        />
                        <label htmlFor={`material-${option}`}>{option}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-section">
                <div 
                  className="filter-section-header" 
                  onClick={() => toggleFilterSection('pattern')}
                >
                  <h4>Pattern</h4>
                  <ChevronDown 
                    size={16} 
                    className={`chevron ${expandedFilters.pattern ? 'rotated' : ''}`} 
                  />
                </div>
                {expandedFilters.pattern && (
                  <div className="filter-options">
                    {patternOptions.map(option => (
                      <div key={option} className="filter-option">
                        <input
                          type="checkbox"
                          id={`pattern-${option}`}
                          checked={selectedPattern.includes(option)}
                          onChange={() => toggleFilterOption('pattern', option)}
                        />
                        <label htmlFor={`pattern-${option}`}>{option}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="filter-actions">
                <button className="reset-button" onClick={resetFilters}>
                  Reset Filters
                </button>
              </div>
            </div>
          )}
          
          {/* Main Content */}
          <div className="main-content">
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-container">
                    <img src={product.image} alt={product.title} className="product-image" />
                    {product.badge && <span className={`badge ${product.badge.toLowerCase()}`}>{product.badge}</span>}
                    <button className="like-btn">
                      <Heart size={20} className="heart-icon" />
                    </button>
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-category">{product.category}</p>
                    <div className="product-rating">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className={i < Math.floor(product.rating?.rate || 0) ? 'star filled' : 'star'} 
                          fill={i < Math.floor(product.rating?.rate || 0) ? 'currentColor' : 'none'}
                        />
                      ))}
                      <span className="rating-count">({product.rating?.count || 0})</span>
                    </div>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                    <button className="add-to-cart-btn">Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Mobile Filter Drawer */}
        {showMobileFilters && (
          <div className="mobile-filter-drawer">
            <div className="drawer-header">
              <h3>Filters</h3>
              <button 
                className="close-drawer" 
                onClick={() => setShowMobileFilters(false)}
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="drawer-content">
              <div className="filter-group">
                <h4>Categories</h4>
                <div className="category-filters">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`filter-chip ${selectedCategory.includes(category) ? 'active' : ''}`}
                      onClick={() => toggleCategoryFilter(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="filter-group">
                <h4>Price Range</h4>
                <div className="price-inputs">
                  <input 
                    type="number" 
                    placeholder="Min" 
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  />
                  <span>-</span>
                  <input 
                    type="number" 
                    placeholder="Max" 
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  />
                </div>
              </div>
              
              <div className="filter-group">
                <h4>Rating</h4>
                <div className="rating-filters">
                  {[4, 3, 2, 1].map(rating => (
                    <button
                      key={rating}
                      className={`rating-chip ${selectedRatings.includes(rating) ? 'active' : ''}`}
                      onClick={() => toggleRatingFilter(rating)}
                    >
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={14} 
                            className={i < rating ? 'star filled' : 'star'} 
                            fill={i < rating ? 'currentColor' : 'none'}
                          />
                        ))}
                        <span>& Up</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="drawer-actions">
              <button className="reset-button" onClick={resetFilters}>
                Reset
              </button>
              <button 
                className="apply-button" 
                onClick={() => setShowMobileFilters(false)}
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}
        
        {/* Mobile Filter Overlay */}
        {showMobileFilters && (
          <div 
            className="mobile-filter-overlay" 
            onClick={() => setShowMobileFilters(false)}
          ></div>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="newsletter">
            <h3 className="newsletter-title">BE IN THE KNOW</h3>
            <p className="newsletter-description">Subscribe to our newsletter for updates on new arrivals and special offers.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" className="newsletter-input" />
              <button className="newsletter-button">SUBSCRIBE</button>
            </div>
          </div>
          <div className="footer-links">
            <div className="link-column">
              <h4 className="footer-heading">SHOP</h4>
              <ul className="footer-list">
                <li><a href="#" className="footer-link">New Arrivals</a></li>
                <li><a href="#" className="footer-link">Best Sellers</a></li>
                <li><a href="#" className="footer-link">Sale</a></li>
                <li><a href="#" className="footer-link">Categories</a></li>
              </ul>
            </div>
            <div className="link-column">
              <h4 className="footer-heading">ABOUT US</h4>
              <ul className="footer-list">
                <li><a href="#" className="footer-link">Our Story</a></li>
                <li><a href="#" className="footer-link">Careers</a></li>
                <li><a href="#" className="footer-link">Press</a></li>
                <li><a href="#" className="footer-link">Sustainability</a></li>
              </ul>
            </div>
            <div className="link-column">
              <h4 className="footer-heading">CUSTOMER CARE</h4>
              <ul className="footer-list">
                <li><a href="#" className="footer-link">Help Center</a></li>
                <li><a href="#" className="footer-link">Shipping</a></li>
                <li><a href="#" className="footer-link">Returns</a></li>
                <li><a href="#" className="footer-link">Contact Us</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="social-icons">
              <a href="#" className="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="#" className="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
            <div className="payments">
              <span className="payment-icon">
                <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                  <rect width="32" height="20" rx="4" fill="#1E90FF"/>
                  <text x="16" y="13" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">VISA</text>
                </svg>
              </span>
              <span className="payment-icon">
                <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                  <rect width="32" height="20" rx="4" fill="#FF6347"/>
                  <text x="16" y="13" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">MC</text>
                </svg>
              </span>
              <span className="payment-icon">
                <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                  <rect width="32" height="20" rx="4" fill="#32CD32"/>
                  <text x="16" y="13" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">PP</text>
                </svg>
              </span>
              <span className="payment-icon">
                <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                  <rect width="32" height="20" rx="4" fill="#FFD700"/>
                  <text x="16" y="13" textAnchor="middle" fill="black" fontSize="8" fontWeight="bold">AE</text>
                </svg>
              </span>
            </div>
          </div>
          <p className="copyright">&copy; 2025 FakeStore. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;