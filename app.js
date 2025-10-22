// Art Gallery Application JavaScript

// Artwork data
const artworks = [
  {
    id: 1,
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    year: 1889,
    category: "Post-Impressionism",
    description: "One of the most recognizable pieces in modern art, The Starry Night was painted during Van Gogh's stay at the asylum of Saint-Paul-de-Mausole in Saint-Rémy-de-Provence. The painting features a swirling night sky filled with stars and a bright crescent moon over a peaceful French village with a prominent cypress tree in the foreground. Van Gogh painted this masterpiece from memory during the day, as he was not allowed to paint in his bedroom at night. The painting is characterized by bold, dramatic brushstrokes and vibrant colors that create a sense of movement and emotion. Despite being one of his most famous works, Van Gogh only mentioned it briefly in his letters and considered it a failure. Today, it is housed in the Museum of Modern Art in New York and is considered a masterpiece of Post-Impressionism.",
    similar_artworks: [
      { title: "Cafe Terrace at Night", artist: "Vincent van Gogh" },
      { title: "Sunflowers", artist: "Vincent van Gogh" },
      { title: "Wheatfield with Crows", artist: "Vincent van Gogh" }
    ]
  },
  {
    id: 2,
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    year: "1503-1519",
    category: "Renaissance",
    description: "The Mona Lisa is arguably the world's most famous portrait and most recognizable artwork. Painted by Leonardo da Vinci between 1503 and 1519 while he was living in Florence, the painting depicts a woman with an enigmatic smile that has captivated viewers for centuries. The subject's identity has been debated, though most scholars believe she is Lisa Gherardini, wife of a Florentine merchant. Da Vinci used innovative techniques including sfumato (subtle gradations of light and shadow) to create the mysterious quality of her expression. The painting is unusual in that it was created on a cottonwood panel rather than canvas, which has contributed to its remarkable preservation over six centuries without restoration. The background features a dreamlike landscape with winding paths and a distant bridge. Now housed in the Louvre Museum in Paris, the Mona Lisa continues to be an object of fascination and pilgrimage for millions of visitors annually.",
    similar_artworks: [
      { title: "The Last Supper", artist: "Leonardo da Vinci" },
      { title: "Lady with an Ermine", artist: "Leonardo da Vinci" },
      { title: "The Virgin of the Rocks", artist: "Leonardo da Vinci" }
    ]
  },
  {
    id: 3,
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    year: 1665,
    category: "Baroque",
    description: "Often referred to as the 'Mona Lisa of the North,' Girl with a Pearl Earring is one of Johannes Vermeer's masterpieces from the Dutch Golden Age. The painting captures a young girl in exotic dress wearing a large pearl earring, turning to look over her shoulder at the viewer with a mysterious expression. The identity of the girl remains unknown, adding to the painting's mystique and fascination. Vermeer's exceptional use of light and shadow, particularly in the luminous pearl earring and the girl's dewy skin, demonstrates his mastery of the Baroque style. The painting is technically not a portrait but a 'tronie'—a Dutch term for a character study or head that's not meant to be a formal portrait. The work was virtually forgotten for centuries until it was rediscovered at an auction in The Hague in 1881, where it sold for only two guilders. Today, it is housed in the Mauritshuis gallery in The Hague and has become one of the most beloved paintings in art history.",
    similar_artworks: [
      { title: "The Milkmaid", artist: "Johannes Vermeer" },
      { title: "View of Delft", artist: "Johannes Vermeer" },
      { title: "The Art of Painting", artist: "Johannes Vermeer" }
    ]
  },
  {
    id: 4,
    title: "The Persistence of Memory",
    artist: "Salvador Dalí",
    year: 1931,
    category: "Surrealism",
    description: "The Persistence of Memory is one of Salvador Dalí's most iconic surrealist works, instantly recognizable for its melting pocket watches draped over a dreamlike landscape. Painted in 1931, this relatively small canvas (24 x 33 cm) has had an enormous impact on popular culture and the art world. According to Dalí, the painting was inspired by abstract associations he had while observing processed Camembert cheese melting in the sun. The work explores themes of time, memory, and the subconscious mind. The barren landscape is believed to be inspired by the coast of Catalonia, Spain, where Dalí spent much of his youth. The strange, fleshy creature in the center is thought to be a self-portrait of the artist. The ants crawling on one of the watches symbolize decay and death. Dalí's technical precision combined with bizarre, dream-like imagery perfectly exemplifies the Surrealist movement's goal to unlock the creative potential of the unconscious mind. The painting is housed in the Museum of Modern Art in New York.",
    similar_artworks: [
      { title: "The Elephants", artist: "Salvador Dalí" },
      { title: "Swans Reflecting Elephants", artist: "Salvador Dalí" },
      { title: "The Burning Giraffe", artist: "Salvador Dalí" }
    ]
  },
  {
    id: 5,
    title: "Impression, Sunrise",
    artist: "Claude Monet",
    year: 1872,
    category: "Impressionism",
    description: "Impression, Sunrise is the painting that gave the Impressionist movement its name. Painted by Claude Monet in 1872, it depicts the port of Le Havre in northwestern France at sunrise. The painting shows Monet's harbor with small boats and industry in the background, all rendered in Monet's characteristic loose brushstrokes and emphasis on light and color over detail. The orange sun and its reflection on the rippling water create a stunning focal point against the blue-gray mist of the morning harbor. When the painting was first exhibited in 1874 at the first Impressionist exhibition, art critic Louis Leroy used the title derisively in his review, saying the work was merely an 'impression' and not a finished painting. However, Monet and his fellow artists embraced the term, and Impressionism became one of the most influential movements in art history. The painting perfectly captures a fleeting moment in time and the atmospheric effects of light on water—key characteristics of the Impressionist style. It is currently housed in the Musée Marmottan Monet in Paris.",
    similar_artworks: [
      { title: "Water Lilies", artist: "Claude Monet" },
      { title: "Poppy Field", artist: "Claude Monet" },
      { title: "Woman with a Parasol", artist: "Claude Monet" }
    ]
  }
];

// Application state
let currentPage = 'login';
let currentArtwork = null;
let isLoggedIn = false;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupAnimations();
  setupNavigation();
});

// Initialize the application
function initializeApp() {
  showPage('login');
  hideLoading();
  populateGallery();
  
  // Add smooth scrolling to all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Page navigation system
function showPage(pageName, artworkId = null) {
  showLoading();
  
  setTimeout(() => {
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(page => {
      page.classList.remove('active');
    });
    
    // Handle navigation and footer visibility
    const nav = document.getElementById('mainNav');
    const footer = document.getElementById('mainFooter');
    
    if (pageName === 'login' || pageName === 'signup') {
      nav.style.display = 'none';
      footer.style.display = 'none';
      isLoggedIn = false;
    } else {
      nav.style.display = 'block';
      footer.style.display = 'block';
      isLoggedIn = true;
    }
    
    // Show specific page
    switch(pageName) {
      case 'login':
        document.getElementById('loginPage').classList.add('active');
        break;
      case 'signup':
        document.getElementById('signupPage').classList.add('active');
        break;
      case 'home':
        document.getElementById('homePage').classList.add('active');
        addPageAnimations('home');
        break;
      case 'gallery':
        document.getElementById('galleryPage').classList.add('active');
        addPageAnimations('gallery');
        break;
      case 'artwork':
        if (artworkId) {
          showArtworkDetails(artworkId);
        }
        document.getElementById('artPage').classList.add('active');
        addPageAnimations('artwork');
        break;
    }
    
    currentPage = pageName;
    
    // Scroll to top
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    hideLoading();
  }, 500);
}

// Login function
function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  // Simple validation (no real validation required per instructions)
  if (username.trim() && password.trim()) {
    showPage('home');
  } else {
    // Show a simple alert for empty fields
    showNotification('Please enter both username and password', 'warning');
  }
}

// Signup function
function signup() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('newPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  
  // Simple validation (no real validation required per instructions)
  if (name.trim() && email.trim() && password.trim() && confirmPassword.trim()) {
    showPage('home');
  } else {
    showNotification('Please fill in all fields', 'warning');
  }
}

// Populate gallery with artwork cards
function populateGallery() {
  const galleryGrid = document.getElementById('artworkGrid');
  
  const backgroundClasses = ['bg-1', 'bg-2', 'bg-3', 'bg-4', 'bg-5'];
  
  galleryGrid.innerHTML = artworks.map((artwork, index) => `
    <div class="col-lg-4 col-md-6 mb-4">
      <div class="artwork-card shadow-hover fade-in-up" style="animation-delay: ${index * 0.1}s">
        <div class="artwork-card-image">
          <div class="image-placeholder" style="background: var(--color-${backgroundClasses[index % backgroundClasses.length]})">
            <i class="fas fa-image"></i>
          </div>
        </div>
        <div class="artwork-card-content">
          <h3 class="artwork-card-title">${artwork.title}</h3>
          <p class="artwork-card-artist">by ${artwork.artist}</p>
          <p class="artwork-card-year">${artwork.year} • ${artwork.category}</p>
          <button class="artwork-card-btn" onclick="showPage('artwork', ${artwork.id})">
            View Details
            <i class="fas fa-arrow-right ms-2"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Show artwork details
function showArtworkDetails(artworkId) {
  const artwork = artworks.find(art => art.id === artworkId);
  if (!artwork) return;
  
  currentArtwork = artwork;
  
  // Update breadcrumb
  document.getElementById('breadcrumbTitle').textContent = artwork.title;
  
  // Update artwork details
  document.getElementById('artworkTitle').textContent = artwork.title;
  document.getElementById('artworkArtist').textContent = `by ${artwork.artist}`;
  document.getElementById('artworkYear').textContent = artwork.year;
  document.getElementById('artworkCategory').textContent = artwork.category;
  
  // Create description paragraphs
  const descriptionContainer = document.getElementById('artworkDescription');
  const paragraphs = artwork.description.split('. ');
  const formattedParagraphs = [];
  
  let currentParagraph = '';
  for (let i = 0; i < paragraphs.length; i++) {
    currentParagraph += paragraphs[i];
    if (i < paragraphs.length - 1) currentParagraph += '. ';
    
    if (currentParagraph.length > 300 || i === paragraphs.length - 1) {
      formattedParagraphs.push(currentParagraph);
      currentParagraph = '';
    }
  }
  
  descriptionContainer.innerHTML = formattedParagraphs.map(p => `<p>${p}</p>`).join('');
  
  // Update artwork image with category-based background
  const imageContainer = document.getElementById('artworkImage');
  const categoryBackgrounds = {
    'Post-Impressionism': 'var(--color-bg-1)',
    'Renaissance': 'var(--color-bg-2)',
    'Baroque': 'var(--color-bg-3)',
    'Surrealism': 'var(--color-bg-4)',
    'Impressionism': 'var(--color-bg-5)'
  };
  
  imageContainer.innerHTML = `
    <div class="image-placeholder" style="background: ${categoryBackgrounds[artwork.category] || 'var(--color-bg-1)'}">
      <i class="fas fa-image"></i>
    </div>
  `;
  
  // Populate similar artworks
  const similarContainer = document.getElementById('similarArtworks');
  const backgroundClasses = ['bg-6', 'bg-7', 'bg-8'];
  
  similarContainer.innerHTML = artwork.similar_artworks.map((similar, index) => `
    <div class="col-md-4 mb-3">
      <div class="similar-artwork-card">
        <div class="similar-artwork-image" style="background: var(--color-${backgroundClasses[index % backgroundClasses.length]})">
          <i class="fas fa-paint-brush"></i>
        </div>
        <div class="similar-artwork-content">
          <h6 class="similar-artwork-title">${similar.title}</h6>
          <p class="similar-artwork-artist">${similar.artist}</p>
        </div>
      </div>
    </div>
  `).join('');
}

// Add page animations
function addPageAnimations(pageName) {
  setTimeout(() => {
    const elements = document.querySelectorAll(`#${pageName}Page .fade-in-up`);
    elements.forEach((el, index) => {
      el.style.animationDelay = `${index * 0.1}s`;
      el.classList.add('fade-in-up');
    });
  }, 100);
}

// Setup general animations
function setupAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements for animation
  document.querySelectorAll('.feature-card, .artwork-card').forEach(el => {
    observer.observe(el);
  });
}

// Setup navigation enhancements
function setupNavigation() {
  // Add active state to navigation links
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
      });
      e.target.classList.add('active');
    }
  });
  
  // Add scroll effect to navbar
  window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    if (navbar && navbar.style.display !== 'none') {
      if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(30, 58, 138, 0.98)';
        navbar.style.backdropFilter = 'blur(15px)';
      } else {
        navbar.style.backgroundColor = 'rgba(30, 58, 138, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
      }
    }
  });
}

// Loading functions
function showLoading() {
  document.getElementById('loadingOverlay').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loadingOverlay').style.display = 'none';
}

// Notification system
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `alert alert-${type} notification-toast`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    z-index: 10000;
    min-width: 300px;
    animation: slideInRight 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Search functionality (visual only as per requirements)
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.querySelector('.search-bar input');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(function() {
      // Visual feedback only
      if (this.value.length > 0) {
        this.style.borderColor = 'var(--color-primary)';
      } else {
        this.style.borderColor = 'var(--color-border)';
      }
    }, 300));
  }
});

// Add custom CSS animations
const customStyles = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .notification-toast {
    border-radius: 0.5rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = customStyles;
document.head.appendChild(styleSheet);

// Enhanced image hover effects
document.addEventListener('mouseover', function(e) {
  if (e.target.closest('.artwork-image')) {
    e.target.closest('.artwork-image').style.cursor = 'zoom-in';
  }
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
  if (currentPage === 'home') {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-background, .hero-overlay');
    
    parallaxElements.forEach(element => {
      const speed = 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  }
});

// Add entrance animations for auth pages
function addAuthAnimations() {
  const authCards = document.querySelectorAll('.auth-card');
  authCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('fade-in');
    }, index * 200);
  });
}

// Enhanced button interactions
document.addEventListener('click', function(e) {
  if (e.target.matches('.btn, .artwork-card-btn, .auth-btn')) {
    // Add ripple effect
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      pointer-events: none;
    `;
    
    const rect = e.target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    e.target.style.position = 'relative';
    e.target.style.overflow = 'hidden';
    e.target.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
});

// Add ripple animation CSS
const rippleStyles = `
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;

const rippleStyleSheet = document.createElement('style');
rippleStyleSheet.textContent = rippleStyles;
document.head.appendChild(rippleStyleSheet);

// Initialize auth animations when auth pages are shown
setInterval(() => {
  if (currentPage === 'login' || currentPage === 'signup') {
    addAuthAnimations();
  }
}, 100);

console.log('🎨 Art Gallery Application Loaded Successfully!');
console.log('📱 Features: Multi-page navigation, smooth animations, responsive design');
console.log('🖼️ Artworks loaded:', artworks.length);