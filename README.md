# Jarvish - Revolutionary Smart Product Landing Page

A modern, animated product selling landing page built with cutting-edge web technologies. This landing page showcases a fictional smart product called "Jarvish" with stunning animations, 3D graphics, and interactive features.

## 🚀 Features

### ✨ Animations & Effects
- **GSAP Animations**: Smooth, professional animations throughout the page
- **Loading Screen**: Animated loading screen with brand reveal
- **Scroll-Triggered Animations**: Elements animate as they come into view
- **Parallax Effects**: Floating elements with parallax movement
- **Custom Cursor**: Interactive cursor effects on hoverable elements
- **Barba.js Transitions**: Smooth page transitions (ready for multi-page setup)

### 🎨 Visual Design
- **Modern UI/UX**: Clean, professional design with gradient backgrounds
- **Responsive Design**: Fully responsive across all devices
- **3D Product Model**: Interactive Three.js 3D model in the hero section
- **Floating Elements**: Animated icons and visual elements
- **Glass Morphism**: Modern glass-like effects and blur backgrounds

### 📱 Interactive Elements
- **Video Player**: Custom video player with play/pause functionality
- **Contact Form**: Functional contact form with validation
- **Navigation**: Smooth scrolling navigation with mobile menu
- **Pricing Cards**: Interactive pricing section with hover effects
- **Scroll to Top**: Animated scroll-to-top button

### 🛠 Technical Features
- **Performance Optimized**: Lazy loading, debounced scroll events
- **Cross-Browser Compatible**: Works on all modern browsers
- **SEO Friendly**: Semantic HTML structure
- **Accessibility**: ARIA labels and keyboard navigation support

## 🛠 Technologies Used

### Core Technologies
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Modern JavaScript with async/await

### Animation Libraries
- **GSAP (GreenSock)**: Professional animation library
- **ScrollTrigger**: Scroll-triggered animations
- **Barba.js**: Page transition library

### 3D Graphics
- **Three.js**: 3D graphics and product visualization

### External Libraries
- **Font Awesome**: Icon library
- **Google Fonts**: Inter font family

## 📁 Project Structure

```
Jarvish/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Enjoy** the animated landing page!

### For Development

If you want to run this locally with a web server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 🎯 Key Sections

### 1. Hero Section
- Animated title with staggered text reveal
- 3D product model with Three.js
- Floating animated elements
- Call-to-action buttons

### 2. Features Section
- Grid layout with animated cards
- Icon animations on hover
- Scroll-triggered reveal animations

### 3. Demo Section
- Custom video player
- Animated statistics counters
- Split layout with text and video

### 4. Pricing Section
- Interactive pricing cards
- Featured plan highlighting
- Hover animations and effects

### 5. Contact Section
- Functional contact form
- Animated form submission
- Contact information display

## 🎨 Customization

### Colors
The main color scheme uses CSS custom properties. You can easily change colors by modifying the gradient values in `styles.css`:

```css
/* Primary gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Accent color */
background: linear-gradient(45deg, #ffd700, #ffed4e);
```

### Content
- Update text content in `index.html`
- Replace video source in the demo section
- Modify contact information
- Update pricing plans

### 3D Model
The Three.js product model can be customized in `script.js`:
- Change geometry (currently a box)
- Modify materials and colors
- Adjust lighting setup
- Change animation parameters

## 📱 Responsive Design

The landing page is fully responsive with breakpoints at:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔧 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ Internet Explorer (not supported)

## 🚀 Performance Features

- **Lazy Loading**: Images load only when needed
- **Debounced Events**: Optimized scroll and resize handlers
- **Efficient Animations**: Hardware-accelerated CSS transforms
- **Minimal Dependencies**: Only essential external libraries

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

## 📞 Support

If you have any questions or need help with customization, feel free to reach out!

---

**Built with ❤️ using modern web technologies**
