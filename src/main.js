import './style.css'
import { 
  ShoppingBag, 
  Gift, 
  Users, 
  Send, 
  Info, 
  MessageCircle, 
  ChevronRight, 
  Star,
  MapPin,
  Phone,
  LayoutGrid,
  Heart
} from 'lucide'

const app = document.querySelector('#app')

// Navigation Component
const Navbar = `
  <nav id="main-nav">
    <div class="container nav-content">
      <a href="#" class="logo" data-page="home" style="display: flex; align-items: center; gap: 1rem;">
        <img src="/logo.png" alt="The Gifting Company Logo" style="height: 40px; width: 40px; border-radius: 50%; object-fit: cover; border: 1px solid var(--accent-blue);">
        <span><span class="text-gradient">The Gifting</span> Company</span>
      </a>
      <div class="nav-links">
        <a href="#" data-page="home">Home</a>
        <a href="#" data-page="products">Products</a>
        <a href="#" data-page="occasions">Occasions</a>
        <a href="#" data-page="custom">Custom Orders</a>
        <a href="#" data-page="about">About</a>
        <a href="#" data-page="contact">Contact</a>
      </div>
    </div>
  </nav>
`

// Home Page Template
const HomeView = `
  <div class="animate-fade-up">
    <!-- Hero Section -->
    <section class="hero-section" style="min-height: 90vh; display: flex; align-items: center; background: radial-gradient(circle at top right, rgba(157, 80, 187, 0.1), transparent); position: relative; overflow: hidden;">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 4rem; align-items: center;">
          <div>
            <span class="text-gradient" style="font-weight: 600; font-size: 1.1rem; letter-spacing: 0.1em; text-transform: uppercase;">Modern Gifting Solutions</span>
            <h1 style="font-size: 5rem; line-height: 1.1; margin: 1rem 0 2rem;">Make Every Celebration <br><span class="text-gradient">Memorable</span></h1>
            <p style="font-size: 1.25rem; color: var(--text-secondary); margin-bottom: 3rem; max-width: 500px;">Experience the future of gifting with our curated selection of premium return gifts, toys, and custom creations in Chennai.</p>
            <div style="display: flex; gap: 1.5rem;">
              <a href="#" class="btn btn-primary" data-page="products">Explore Collection <i data-lucide="chevron-right"></i></a>
              <a href="#" class="btn btn-glass" data-page="custom">Custom Orders</a>
            </div>
          </div>
          <div style="position: relative;">
            <div class="glass" style="padding: 1rem; border-radius: 30px; transform: perspective(1000px) rotateY(-5deg);">
              <img src="/hero.png" alt="Premium Gift Showcase" style="width: 100%; border-radius: 20px; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
            </div>
            <!-- Floating Stats Card -->
            <div class="glass" style="position: absolute; bottom: -2rem; left: -2rem; padding: 1.5rem; display: flex; align-items: center; gap: 1rem;">
              <div style="width: 50px; height: 50px; background: var(--accent-gradient); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                <i data-lucide="star" style="color: white;"></i>
              </div>
              <div>
                <div style="font-weight: 700; font-size: 1.2rem;">5000+</div>
                <div style="color: var(--text-secondary); font-size: 0.8rem;">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section>
      <div class="container">
        <div class="section-title">
          <span class="text-gradient">Categories</span>
          <h2>Our Specialized Collections</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
          <div class="glass" style="overflow: hidden; cursor: pointer; transition: var(--transition-smooth);" onmouseover="this.style.transform='translateY(-10px)'" onmouseout="this.style.transform='translateY(0)'">
            <img src="/kids.png" alt="Kids Return Gifts" style="width: 100%; height: 250px; object-fit: cover;">
            <div style="padding: 2rem;">
              <h3>Kids Return Gifts</h3>
              <p style="color: var(--text-secondary); margin: 1rem 0;">From magic puzzles to tech toys, find the perfect party favor.</p>
              <a href="#" class="text-gradient" style="font-weight: 600; text-decoration: none;">View All →</a>
            </div>
          </div>
          <div class="glass" style="overflow: hidden; cursor: pointer; transition: var(--transition-smooth);" onmouseover="this.style.transform='translateY(-10px)'" onmouseout="this.style.transform='translateY(0)'">
            <img src="/hero.png" alt="Premium Gifts" style="width: 100%; height: 250px; object-fit: cover; filter: hue-rotate(45deg);">
            <div style="padding: 2rem;">
              <h3>Premium Gifts</h3>
              <p style="color: var(--text-secondary); margin: 1rem 0;">Elegant solutions for weddings, corporate and high-end events.</p>
              <a href="#" class="text-gradient" style="font-weight: 600; text-decoration: none;">View All →</a>
            </div>
          </div>
          <div class="glass" style="overflow: hidden; cursor: pointer; transition: var(--transition-smooth);" onmouseover="this.style.transform='translateY(-10px)'" onmouseout="this.style.transform='translateY(0)'">
            <img src="/custom.png" alt="Custom Gifts" style="width: 100%; height: 250px; object-fit: cover;">
            <div style="padding: 2rem;">
              <h3>Custom Creations</h3>
              <p style="color: var(--text-secondary); margin: 1rem 0;">Personalized name prints and theme-based gift hampers.</p>
              <a href="#" class="text-gradient" style="font-weight: 600; text-decoration: none;">Curate Now →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Festive Banner -->
    <section style="margin: 4rem 0;">
      <div class="container">
        <div class="glass" style="padding: 4rem; background: linear-gradient(90deg, rgba(0, 210, 255, 0.1) 0%, rgba(157, 80, 187, 0.1) 100%); position: relative; overflow: hidden; border-radius: 40px;">
          <div style="position: absolute; right: -5%; top: -20%; opacity: 0.2; transform: rotate(15deg);">
            <i data-lucide="gift" style="width: 300px; height: 300px;"></i>
          </div>
          <div style="max-width: 600px; position: relative; z-index: 1;">
            <h2 style="font-size: 3rem; margin-bottom: 1.5rem;">Festive Season Special!</h2>
            <p style="font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 2rem;">Get up to <span style="color: white; font-weight: 700;">20% OFF</span> on bulk orders for upcoming celebrations. Use code: <span class="text-gradient" style="font-weight: 700; font-family: monospace; letter-spacing: 0.1em;">CELEBRATE20</span></p>
            <a href="#" class="btn btn-primary" data-page="products">Claim Offer</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section>
      <div class="container">
        <div class="section-title">
          <span class="text-gradient">Testimonials</span>
          <h2>What Our Clients Say</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
          <div class="glass" style="padding: 2.5rem;">
            <div style="display: flex; color: gold; margin-bottom: 1rem;">
              <i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>
            </div>
            <p style="font-style: italic; color: var(--text-secondary); margin-bottom: 2rem;">"The return gifts for my daughter's birthday were a hit! Everyone loved the quality and the stylish packaging."</p>
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: #333;"></div>
              <div>
                <div style="font-weight: 600;">Priya R.</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);">Parent, Chennai</div>
              </div>
            </div>
          </div>
          <div class="glass" style="padding: 2.5rem;">
            <div style="display: flex; color: gold; margin-bottom: 1rem;">
              <i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>
            </div>
            <p style="font-style: italic; color: var(--text-secondary); margin-bottom: 2rem;">"Excellent corporate gifting options. The customization was spot on and delivery was very fast."</p>
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: #333;"></div>
              <div>
                <div style="font-weight: 600;">Anand K.</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);">HR Manager</div>
              </div>
            </div>
          </div>
          <div class="glass" style="padding: 2.5rem;">
            <div style="display: flex; color: gold; margin-bottom: 1rem;">
              <i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>
            </div>
            <p style="font-style: italic; color: var(--text-secondary); margin-bottom: 2rem;">"EliteGifts made my wedding favors look so premium. Highly recommend for anyone looking for quality in Chennai."</p>
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: #333;"></div>
              <div>
                <div style="font-weight: 600;">Sneha M.</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);">Bride</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
`

// Other pages will be implemented as templates too
const ProductsView = `
  <div class="animate-fade-up">
    <section>
      <div class="container">
        <div class="section-title">
          <span class="text-gradient">Collection</span>
          <h2>Our Products</h2>
        </div>
        
        <!-- Filters -->
        <div class="glass" style="padding: 1.5rem; margin-bottom: 3rem; display: flex; gap: 2rem; align-items: center; justify-content: space-between;">
           <div style="display: flex; gap: 1.5rem;">
             <select class="glass" style="padding: 0.5rem 1rem; border: none; color: white;">
               <option>All Categories</option>
               <option>Kids Toys</option>
               <option>Home Decor</option>
               <option>Custom Items</option>
             </select>
             <select class="glass" style="padding: 0.5rem 1rem; border: none; color: white;">
               <option>Age: All</option>
               <option>3-5 Years</option>
               <option>6-10 Years</option>
             </select>
           </div>
           <div style="color: var(--text-secondary);">Showing 24 of 120 products</div>
        </div>

        <!-- Product Grid -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem;">
          ${Array(8).fill(0).map((_, i) => `
            <div class="glass" style="overflow: hidden; group transition: var(--transition-smooth);">
              <div style="overflow: hidden; position: relative;">
                <img src="/hero.png" style="width: 100%; height: 250px; object-fit: cover; transition: transform 0.5s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                <div style="position: absolute; top: 1rem; right: 1rem;">
                  <button class="glass" style="padding: 0.5rem; border-radius: 50%; border: none; color: white;"><i data-lucide="heart"></i></button>
                </div>
              </div>
              <div style="padding: 1.5rem;">
                <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Premium Gift Set ${i + 1}</h3>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span class="text-gradient" style="font-weight: 700; font-size: 1.2rem;">₹${(i + 1) * 250 + 499}</span>
                  <button class="btn btn-glass" style="padding: 0.5rem 1rem; font-size: 0.8rem;">Add to Cart</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div style="text-align: center; margin-top: 4rem;">
          <a href="#" class="btn btn-primary">Bulk Order Options</a>
        </div>
      </div>
    </section>
  </div>
`

const OccasionsView = `
  <div class="animate-fade-up">
    <section>
      <div class="container">
        <div class="section-title">
          <span class="text-gradient">Events</span>
          <h2>Gifts for Every Occasion</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 3rem;">
          <div class="glass" style="padding: 3rem;">
             <i data-lucide="gift" style="width: 48px; height: 48px; color: var(--accent-blue); margin-bottom: 1.5rem;"></i>
             <h3 style="font-size: 2rem; margin-bottom: 1rem;">Birthday Return Gifts</h3>
             <p style="color: var(--text-secondary); margin-bottom: 2rem;">Make your little one's special day even more exciting with our unique range of return gifts.</p>
             <a href="#" class="btn btn-glass">Explore Packs</a>
          </div>
          <div class="glass" style="padding: 3rem;">
             <i data-lucide="users" style="width: 48px; height: 48px; color: var(--accent-purple); margin-bottom: 1.5rem;"></i>
             <h3 style="font-size: 2rem; margin-bottom: 1rem;">Wedding Favors</h3>
             <p style="color: var(--text-secondary); margin-bottom: 2rem;">Elegant and culturally rich gifts to thank your guests for being part of your big day.</p>
             <a href="#" class="btn btn-glass">View Collection</a>
          </div>
          <div class="glass" style="padding: 3rem;">
             <i data-lucide="heart" style="width: 48px; height: 48px; color: var(--accent-blue); margin-bottom: 1.5rem;"></i>
             <h3 style="font-size: 2rem; margin-bottom: 1rem;">Baby Shower Kits</h3>
             <p style="color: var(--text-secondary); margin-bottom: 2rem;">Sweet and thoughtful tokens to celebrate the new arrival with friends and family.</p>
             <a href="#" class="btn btn-glass">Curate Kits</a>
          </div>
          <div class="glass" style="padding: 3rem;">
             <i data-lucide="layout-grid" style="width: 48px; height: 48px; color: var(--accent-purple); margin-bottom: 1.5rem;"></i>
             <h3 style="font-size: 2rem; margin-bottom: 1rem;">Corporate Gifting</h3>
             <p style="color: var(--text-secondary); margin-bottom: 2rem;">Professional yet stylish gifts that leave a lasting impression on your clients and employees.</p>
             <a href="#" class="btn btn-glass">Request Quote</a>
          </div>
        </div>
      </div>
    </section>
  </div>
`

const CustomView = `
  <div class="animate-fade-up">
    <section>
      <div class="container" style="max-width: 800px;">
        <div class="section-title">
          <span class="text-gradient">Personalize</span>
          <h2>Custom Orders</h2>
          <p style="color: var(--text-secondary);">Bring your vision to life with our bespoke gifting solutions.</p>
        </div>
        <form class="glass" style="padding: 3rem;">
           <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
             <div>
               <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Your Name</label>
               <input type="text" class="glass" style="width: 100%; padding: 0.8rem; border: none; color: white;" placeholder="Enter name">
             </div>
             <div>
               <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Email Address</label>
               <input type="email" class="glass" style="width: 100%; padding: 0.8rem; border: none; color: white;" placeholder="email@example.com">
             </div>
           </div>
           <div style="margin-bottom: 1.5rem;">
             <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Occasion Type</label>
             <select class="glass" style="width: 100%; padding: 0.8rem; border: none; color: white;">
               <option>Birthday Party</option>
               <option>Wedding Celebration</option>
               <option>Corporate Event</option>
               <option>Other</option>
             </select>
           </div>
           <div style="margin-bottom: 1.5rem;">
             <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Personalization Details</label>
             <textarea class="glass" style="width: 100%; padding: 0.8rem; border: none; color: white; min-height: 120px;" placeholder="e.g. Name print on bags, theme-based toys..."></textarea>
           </div>
           <div style="margin-bottom: 2rem;">
             <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Upload Reference Image</label>
             <div class="glass" style="padding: 2rem; text-align: center; border: 2px dashed rgba(255,255,255,0.2); border-radius: 15px; cursor: pointer;">
                <i data-lucide="info" style="margin-bottom: 1rem;"></i>
                <p>Click to upload or drag and drop</p>
                <input type="file" style="display: none;">
             </div>
           </div>
           <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center;">Submit Custom Request</button>
        </form>
      </div>
    </section>
  </div>
`

const AboutView = `
  <div class="animate-fade-up">
    <section>
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;">
          <div class="glass" style="padding: 1rem; border-radius: 30px;">
             <img src="/hero.png" style="width: 100%; border-radius: 20px; filter: grayscale(1) contrast(1.2);">
          </div>
          <div>
            <span class="text-gradient">Our Story</span>
            <h2 style="font-size: 3rem; margin: 1rem 0 2rem;">Born in Chennai, Crafted for <span class="text-gradient">Memories</span></h2>
            <p style="color: var(--text-secondary); margin-bottom: 1.5rem; font-size: 1.1rem;">The Gifting Company Chennai started with a simple mission: to replace generic party favors with thoughtful, high-quality treasures that guests actually cherish.</p>
            <p style="color: var(--text-secondary); margin-bottom: 2rem; font-size: 1.1rem;">Based in the heart of Chennai, we combine traditional hospitality with a modern, futuristic aesthetic. Every gift we curate is a blend of quality, style, and celebration.</p>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
              <div>
                <h4 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Quality First</h4>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">We hand-pick every item to ensure it meets our premium standards.</p>
              </div>
              <div>
                <h4 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Fast Delivery</h4>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Express shipping across Chennai and reliable bulk logistics.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
`

const ContactView = `
  <div class="animate-fade-up">
    <section>
      <div class="container">
        <div class="section-title">
          <span class="text-gradient">Get In Touch</span>
          <h2>Connect with Us</h2>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 3rem;">
           <div class="glass" style="padding: 3rem;">
              <h3 style="margin-bottom: 2rem;">Contact Details</h3>
              <div style="display: flex; flex-direction: column; gap: 2rem;">
                <div style="display: flex; gap: 1rem; align-items: start;">
                   <div style="width: 40px; height: 40px; background: rgba(255,255,255,0.05); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                      <i data-lucide="phone" style="width: 18px; color: var(--accent-blue);"></i>
                   </div>
                   <div>
                      <div style="font-weight: 600;">Phone</div>
                      <div style="color: var(--text-secondary);">+91 98765 43210</div>
                   </div>
                </div>
                <div style="display: flex; gap: 1rem; align-items: start;">
                   <div style="width: 40px; height: 40px; background: rgba(255,255,255,0.05); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                      <i data-lucide="map-pin" style="width: 18px; color: var(--accent-blue);"></i>
                   </div>
                   <div>
                      <div style="font-weight: 600;">Location</div>
                      <div style="color: var(--text-secondary);">Adyar, Chennai - 600020</div>
                   </div>
                </div>
              </div>
           </div>
           <div class="glass" style="padding: 3rem;">
              <h3 style="margin-bottom: 2rem;">Quick Enquiry</h3>
              <form style="display: flex; flex-direction: column; gap: 1.5rem;">
                <input type="text" class="glass" style="padding: 1rem; border: none; color: white;" placeholder="Full Name">
                <input type="email" class="glass" style="padding: 1rem; border: none; color: white;" placeholder="Email">
                <textarea class="glass" style="padding: 1rem; border: none; color: white; min-height: 150px;" placeholder="Message"></textarea>
                <button type="submit" class="btn btn-primary">Send Message <i data-lucide="send"></i></button>
              </form>
           </div>
        </div>
      </div>
    </section>
  </div>
`

// Footer Component
const Footer = `
  <footer class="glass" style="border-radius: 40px 40px 0 0; padding: 6rem 0 2rem; margin-top: 4rem;">
    <div class="container">
      <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 4rem; margin-bottom: 4rem;">
        <div>
          <a href="#" class="logo" data-page="home" style="margin-bottom: 2rem; display: flex; flex-direction: column; align-items: start; gap: 1.2rem; text-decoration: none;">
            <img src="/logo.png" alt="The Gifting Company Logo" style="height: 80px; width: 80px; border-radius: 50%; object-fit: cover; border: 2px solid var(--accent-blue); padding: 5px; background: rgba(255,255,255,0.05);">
            <div style="line-height: 1.2;">
              <div style="font-size: 1.8rem; font-weight: 800; color: white;"><span class="text-gradient">THE GIFTING</span></div>
              <div style="font-size: 1.4rem; font-weight: 600; color: var(--text-secondary); letter-spacing: 0.1em; text-transform: uppercase;">COMPANY</div>
            </div>
          </a>
          <p style="color: var(--text-secondary); max-width: 320px; font-size: 0.95rem;">Chennai's premier gifting company specializing in curated return gifts and custom creations for every celebration.</p>
        </div>
        <div>
          <h4 style="margin-bottom: 1.5rem;">Explore</h4>
          <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            <a href="#" style="color: var(--text-secondary); text-decoration: none;">New Arrivals</a>
            <a href="#" style="color: var(--text-secondary); text-decoration: none;">Bulk Orders</a>
            <a href="#" style="color: var(--text-secondary); text-decoration: none;">Festival Deals</a>
          </div>
        </div>
        <div>
          <h4 style="margin-bottom: 1.5rem;">Support</h4>
          <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            <a href="#" style="color: var(--text-secondary); text-decoration: none;">FAQ</a>
            <a href="#" style="color: var(--text-secondary); text-decoration: none;">Shipping Policy</a>
            <a href="#" style="color: var(--text-secondary); text-decoration: none;">Returns</a>
          </div>
        </div>
      </div>
      <div style="border-top: 1px solid var(--glass-border); padding-top: 2rem; display: flex; justify-content: space-between; align-items: center; color: var(--text-secondary); font-size: 0.9rem;">
        <div>© 2026 The Gifting Company Chennai. All rights reserved.</div>
        <div style="display: flex; gap: 2rem;">
          <a href="#" style="color: inherit;">Instagram</a>
          <a href="#" style="color: inherit;">Facebook</a>
          <a href="#" style="color: inherit;">Twitter</a>
        </div>
      </div>
    </div>
  </footer>
`

// Router Logic
const views = {
  home: HomeView,
  products: ProductsView,
  occasions: OccasionsView,
  custom: CustomView,
  about: AboutView,
  contact: ContactView
}

function render(viewName) {
  app.innerHTML = `
    ${Navbar}
    <main style="margin-top: 80px;">
      ${views[viewName] || HomeView}
    </main>
    ${Footer}
  `
  
  // Replace icons
  import('lucide').then(lucide => {
    lucide.createIcons()
  })
  
  // Re-attach listeners
  attachListeners()
  
  // Scroll to top
  window.scrollTo(0, 0)
}

function attachListeners() {
  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const page = e.currentTarget.getAttribute('data-page')
      window.history.pushState({ page }, '', `#${page}`)
      render(page)
    })
  })
}

// Initial Render
const hash = window.location.hash.replace('#', '') || 'home'
render(hash)

// Handle scroll for nav effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('#main-nav')
  if (window.scrollY > 50) {
    nav.classList.add('scrolled')
  } else {
    nav.classList.remove('scrolled')
  }
})

// Handle browser back/forward
window.addEventListener('popstate', (e) => {
  if (e.state && e.state.page) {
    render(e.state.page)
  } else {
    render('home')
  }
})
