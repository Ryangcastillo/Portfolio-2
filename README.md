# Ryan Castillo - Portfolio Website

A modern, responsive portfolio website showcasing Ryan Castillo's expertise in data analysis, business intelligence, and AI innovation. Built with cutting-edge web technologies for optimal performance and user experience.

## 🚀 Features

| Feature | Description | Status |
|---------|-------------|--------|
| **Responsive Design** | Mobile-first design that works seamlessly across all devices | ✅ Complete |
| **Dark/Light Theme** | System-aware theme switching with localStorage persistence | ✅ Complete |
| **Interactive ChatBot** | AI-powered assistant answering questions about Ryan's experience | ✅ Complete |
| **Multi-Page Navigation** | Dedicated sections for Data Analysis, ML, Web Apps, and AI Agents | ✅ Complete |
| **Accessibility** | WCAG 2.1 compliant with screen reader support and keyboard navigation | ✅ Complete |
| **Performance Optimized** | Fast loading with modern build tools and optimized assets | ✅ Complete |
| **SEO Friendly** | Proper meta tags, semantic HTML, and structured data | ✅ Complete |

## 🏗️ Architecture

### Project Structure

```text
src/
├── components/           # Reusable UI components
│   ├── features/        # Feature-specific components
│   │   ├── navigation/  # Navigation components
│   │   └── chat/        # ChatBot components
│   ├── layout/          # Layout components (Header, Footer)
│   └── ui/              # Design system components (shadcn/ui)
├── contexts/            # React Context providers
├── data/                # Static data and configuration
├── hooks/               # Custom React hooks
├── pages/               # Route-based page components
├── styles/              # Global styles and CSS variables
├── types/               # TypeScript type definitions
└── utils/               # Utility functions
```

### Tech Stack

#### Frontend Framework

- **React 18.2.0** - Modern React with hooks and concurrent features
- **React Router DOM 6.8.0** - Client-side routing with nested routes

#### Build & Development

- **Vite 5.4.20** - Fast build tool with HMR and optimized production builds
- **ESLint** - Code linting and formatting consistency

#### Styling & UI

- **Tailwind CSS 4.1.13** - Utility-first CSS framework
- **shadcn/ui** - Accessible, customizable component library
- **Lucide React** - Beautiful, consistent icon library

#### Development Tools

- **PostCSS 8.5.6** - CSS processing with Autoprefixer
- **TypeScript** - Type safety (configured for future migration)

## 🔧 Setup & Installation

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 8+ or **yarn** 1.22+
- **Git** for version control

### Quick Start

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   - Open [http://localhost:5173](http://localhost:5173) in your browser
   - Hot reload enabled for instant feedback

4. **Build for production**

   ```bash
   npm run build
   ```

   - Optimized build created in `dist/` directory

5. **Preview production build**

   ```bash
   npm run preview
   ```

### VS Code Setup Recommendations

#### Essential Extensions

- **ES7+ React/Redux/React-Native snippets** - Code snippets for React development
- **Tailwind CSS IntelliSense** - Autocomplete and syntax highlighting for Tailwind classes
- **Auto Rename Tag** - Automatically rename paired HTML/JSX tags
- **Prettier** - Code formatting for consistent style

#### Recommended Settings

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.includeLanguages": {
    "javascript": "javascript",
    "html": "HTML"
  },
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  }
}
```

## 🤖 AI Development Assistant

This project includes comprehensive documentation for AI-assisted development:

### Available Documentation

- `docs/README.md` - Documentation index and navigation
- `docs/prompts/tailwind-react-vite-agent-prompt.md` - Primary AI coding prompts
- `docs/ops/tailwind-react-vite-integration.md` - Technical integration guide
- `MODULAR_ARCHITECTURE_PROPOSAL.md` - Architecture planning and rationale

### AI Helper Recommendations

- Use the prompts in `docs/prompts/` for consistent AI assistance
- Reference `docs/ops/` for technical implementation details
- Follow the modular architecture patterns established in the codebase

## 📊 Performance Metrics

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Bundle Size**: ~350KB (gzipped: ~90KB)
- **First Contentful Paint**: <1.5s
- **Time to Interactive**: <2.5s

## 🔒 Security & Best Practices

- **Content Security Policy** configured for production builds
- **XSS Protection** with proper input sanitization
- **HTTPS Only** in production environments
- **Dependency Scanning** with npm audit
- **Code Splitting** for optimal loading performance

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
3. Enable automatic deployments on push

### Netlify

1. Connect repository and configure build settings
2. Set publish directory to `dist`
3. Enable form handling for contact features

### Manual Deployment

```bash
npm run build
# Deploy the 'dist' folder to your hosting provider
```

## 📝 Development Workflow

### Code Style

- **ESLint** configuration for consistent code quality
- **Prettier** for automatic code formatting
- **Conventional Commits** for clear git history

### Component Development

1. Create components in appropriate feature directories
2. Use barrel exports for clean imports
3. Follow established naming conventions
4. Include proper TypeScript types (when migrated)

### Testing Strategy

- Component testing with React Testing Library
- E2E testing with Playwright (planned)
- Visual regression testing (planned)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is private and proprietary. All rights reserved © 2024 Ryan Castillo.

## 📞 Contact

### Ryan Castillo

- **Email**: [ryan.castillo@email.com](mailto:ryan.castillo@email.com)
- **LinkedIn**: [linkedin.com/in/ryancastillo](https://linkedin.com/in/ryancastillo)
- **GitHub**: [github.com/ryancastillo](https://github.com/ryancastillo)
- **Location**: Auckland, New Zealand

---

### Built with ❤️ using React, Tailwind CSS, and modern web technologies
