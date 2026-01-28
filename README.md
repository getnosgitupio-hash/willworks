# Stockount - React.js & Tailwind CSS Landing Page

A high-converting SaaS landing page built with **React.js 18** and **Tailwind CSS** for Stockount, an automated inventory audit system targeting operations leaders in pharma, warehousing, and compliance.

## 🚀 Tech Stack

- **React.js 18** - Modern functional components with hooks
- **Tailwind CSS** - Utility-first CSS framework with custom configuration
- **Chart.js** - Interactive data visualizations
- **Font Awesome** - Professional icons
- **Google Fonts (Lexend)** - Clean, enterprise-friendly typography

## 🎯 Key Features

### ✅ React.js Implementation
- **Custom Hooks**: `useScrollAnimation()` for scroll-triggered animations
- **Component Architecture**: Modular, reusable components
- **Modern Patterns**: Functional components, hooks, proper state management
- **Performance**: Optimized with `useRef` to prevent unnecessary re-renders

### ✅ Tailwind CSS Integration
- **Custom Theme**: Extended configuration with Stockount brand colors
- **Utility-First**: Minimal custom CSS, maximum Tailwind utilities
- **Responsive**: Mobile-first design with responsive breakpoints
- **Custom Animations**: Tailwind-integrated keyframes for smooth animations

### ✅ Landing Page Sections
1. **Hero Section** - Animated entrance with floating dashboard mockup
2. **Problem Section** - Grid layout highlighting inventory pain points
3. **Product Introduction** - Mobile-first positioning with scanning demo
4. **Metrics Section** - Animated counters showing key performance indicators
5. **Why Stockount** - Feature cards with hover effects
6. **Testimonials** - Auto-scrolling carousel with measurable results
7. **Dashboard Visualization** - Interactive Chart.js bar chart
8. **Final CTA** - Gradient background with urgency messaging
9. **Assessment Form** - Clean form with validation

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#3B82F6` (Tailwind blue-500)
- **Light Blue**: `#EAF6FF`, `#D6ECFF`
- **White**: `#FFFFFF`
- **Text Dark**: `#1F2937`
- **Text Medium**: `#6B7280`

### Typography
- **Font Family**: Lexend (clean, modern, enterprise-friendly)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive**: Scales from mobile to desktop

### Animations
- **Scroll-triggered**: Elements animate when entering viewport
- **Count-up**: Numbers animate from 0 to target value
- **Floating**: Subtle floating effect for dashboard mockup
- **Slide-in**: Content slides in from sides
- **Fade-in**: Opacity and translateY animations

## 📱 Responsive Design

### Mobile-First Approach
- Default mobile layouts with progressive enhancement
- Breakpoints: `sm`, `md`, `lg`, `xl`
- Touch-friendly interactions and buttons
- Optimized for mobile performance

### Tailwind Utilities
- **Layout**: `grid`, `flex`, `container`
- **Spacing**: `gap-`, `p-`, `m-`, `space-y-`
- **Typography**: `text-`, `font-`, `leading-`
- **Colors**: Custom blue palette
- **Effects**: `shadow-`, `rounded-`, `hover:`

## 🛠 Technical Implementation

### React Components
```javascript
// Custom hook for scroll animations
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  
  // Intersection Observer implementation
  return [ref, isVisible];
};

// Animated counter component
const AnimatedCounter = ({ end, duration = 2000, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useScrollAnimation();
  
  // Count-up animation logic
  return <div ref={ref}>{prefix}{count}{suffix}</div>;
};
```

### Tailwind Configuration
```javascript
// Custom color palette
theme: {
  extend: {
    colors: {
      'stockount-blue': {
        50: '#EAF6FF',
        100: '#D6ECFF',
        500: '#3B82F6',
        600: '#2563EB',
        700: '#1D4ED8'
      }
    },
    fontFamily: {
      'lexend': ['Lexend', 'sans-serif']
    }
  }
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd stockount-landing

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

### Development
The development server runs on `http://localhost:3000` with hot reloading enabled.

## 📈 Conversion Features

### Trust-Building Elements
- Healthcare and pharma company credibility
- Measurable results and testimonials
- Professional design and typography
- Industry-specific messaging

### Urgency & Scarcity
- "Only 3 slots left" messaging
- Limited-time free assessment offer
- Countdown-style urgency in final CTA

### Clear Value Proposition
- Pain point focused messaging
- Quantified benefits (60% faster, 99.5% accuracy)
- Risk reversal with free assessment

## 🔧 Customization

### Easy Customizations
- **Colors**: Update Tailwind config or CSS custom properties
- **Content**: Modify text directly in React components
- **Images**: Replace placeholder images with actual product screenshots
- **Company Logos**: Update social proof section

### Advanced Customizations
- **Animations**: Modify animation timing in CSS keyframes
- **Chart Data**: Update Chart.js configuration
- **Form Fields**: Add/remove fields in AssessmentFormSection
- **Responsive Breakpoints**: Adjust Tailwind classes

## 📊 Performance Optimizations

- **Code Splitting**: React components for optimal loading
- **Image Optimization**: Placeholder images ready for optimization
- **Animation Performance**: CSS transforms and opacity for smooth 60fps
- **Bundle Size**: Tree-shaking with modern React

## ♿ Accessibility

- **Keyboard Navigation**: All interactive elements keyboard accessible
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Color Contrast**: WCAG compliant color combinations
- **Reduced Motion**: Respects user preferences

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is created for Stockount inventory management system.

---

**Built with ❤️ using React.js and Tailwind CSS**