# Fintech

Modern finans yönetim platformu - React, TypeScript, Tailwind CSS ile geliştirildi.

## 🚀 Demo

**Live Demo:** [[https://fintech-demo.netlify.app](https://fintech-demo.netlify.app)](https://fintech-dashboard-case.netlify.app/)

## 📋 Case Study

Bu proje, Node Labs tarafından verilen **Mid/Senior React Developer Case Study** için geliştirilmiştir.

## ✨ Özellikler

### Tamamlanan Gereksinimler

#### 1. Authentication (Sign In / Sign Up)
- ✅ Form validation (React Hook Form + Zod)
- ✅ Loading states & disabled inputs
- ✅ Toast notifications (react-hot-toast)
- ✅ JWT authentication & persistence
- ✅ Auto-redirect to Dashboard

#### 2. Dashboard
- ✅ Financial summary cards
- ✅ Working capital chart (Recharts)
- ✅ Recent transactions table
- ✅ Scheduled transfers list
- ✅ Wallet cards with animations
- ✅ Real-time API data
- ✅ Skeleton loading states
- ✅ Error boundary

#### 3. Design & Performance
- ✅ Pixel-perfect design implementation
- ✅ Fully responsive (mobile, tablet, desktop, 4K)
- ✅ Custom breakpoint (1300px)
- ✅ Performance optimizations (React.memo, useMemo)
- ✅ Code splitting & lazy loading
- ✅ Image lazy loading

#### 4. Code Quality
- ✅ TypeScript
- ✅ Modular component architecture
- ✅ Clean folder structure
- ✅ Reusable custom hooks
- ✅ Centralized API client
- ✅ Global error handling

## 🛠️ Teknolojiler

- **Framework:** React 18 + TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **Routing:** React Router v6
- **Charts:** Recharts
- **Form Validation:** React Hook Form + Zod
- **Build Tool:** Vite
- **Deployment:** Netlify

## 📦 Kurulum
```bash
# Bağımlılıkları yükle
npm install

# Development server başlat
npm run dev

# Production build
npm run build

# Build'i preview et
npm run preview
```

## 🔑 Çevre Değişkenleri

`.env` dosyası oluştur:
```env
VITE_API_BASE_URL=https://case.nodelabs.dev/api
```

## 🎨 Design

- **Figma:** [Link](https://www.figma.com/design/...)
- **API Docs:** [https://case.nodelabs.dev/api/docs](https://case.nodelabs.dev/api/docs)

## 📁 Proje Yapısı
```
src/
├── components/
│   ├── dashboard/      # Dashboard components
│   ├── ui/            # Reusable UI components
│   ├── ErrorBoundary.tsx
│   └── Logo.tsx
├── hooks/
│   └── useFinancial.ts
├── layouts/
│   ├── AuthLayout.tsx
│   └── DashboardLayout.tsx
├── lib/
│   ├── api.ts         # API client
│   ├── format.ts      # Formatters
│   └── clsx.ts        # Utilities
├── pages/
│   ├── SignIn.tsx
│   ├── SignUp.tsx
│   ├── Dashboard.tsx
│   └── Placeholder.tsx
├── store/
│   └── auth.ts        # Zustand store
├── App.tsx
└── main.tsx
```

## 🎯 Performance Metrics

- **Bundle Size:** ~180KB (gzipped)
- **First Contentful Paint:** ~1.2s
- **Lighthouse Score:** 95+

## 📝 Developer Notes

### Key Optimizations
- React.memo() for expensive components
- useMemo() for heavy calculations
- useCallback() for event handlers
- Code splitting with React.lazy()
- Image lazy loading
- React Query caching (staleTime: 5min)

### Browser Support
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)

## 👤 Geliştirici

**[Tolgahan Bulut]**
- GitHub: https://github.com/TolgahanBulut
- LinkedIn: https://www.linkedin.com/in/tolgahanbulut/
- Email: tolgahanb96@gmail.com

## 📄 Lisans

MIT License - Bu proje eğitim amaçlı geliştirilmiştir.
