# Article Management App

A modern, full-featured article management system built with React, Redux Toolkit, React Query, and Lexical editor. This application demonstrates advanced React patterns, state management, rich text editing, and cloud deployment with comprehensive testing coverage.

## 🚀 **Estado del Proyecto**

**✅ DESPLEGADO EN PRODUCCIÓN**  
**🌐 URL:** [http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com/](http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com/)  
**📦 Infraestructura:** AWS S3 + Hosting Web  
**🔧 Estado:** Activo y Funcionando

[![Deployment Status](https://img.shields.io/badge/Deployment-Active%20%26%20Running-brightgreen)](http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com/)
[![AWS S3](https://img.shields.io/badge/AWS-S3%20Hosting-orange)](https://aws.amazon.com/s3/)
[![React](https://img.shields.io/badge/React-18+-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC)](https://tailwindcss.com/)
[![Testing](https://img.shields.io/badge/Testing-Vitest%20%2B%20Cypress-green)](https://vitest.dev/)

## 🎯 **Quick Start**

**¿Quieres ver la aplicación en acción?**  
👉 **[Acceder a la Aplicación Desplegada](http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com/)**

**Credenciales de prueba:**
- **Admin:** `admin@example.com` / `password123`
- **Editor:** `editor@example.com` / `password123`
- **Reader:** `reader@example.com` / `password123`

## 🚀 Features

- **Article Management**: Create, read, update, and delete articles with full CRUD operations
- **Rich Text Editing**: Custom Lexical editor with advanced plugins (mentions, word count, toolbar)
- **Authentication**: User login/register with role-based access control (Admin, Editor, Reader)
- **Categories & Subcategories**: Hierarchical content organization with filtering
- **Rating System**: 5-star rating system with visual feedback
- **Favorites**: Save articles to favorites with persistent storage
- **Search & Filtering**: Advanced filtering by category, author, rating, favorites, and text search
- **Pagination**: Efficient pagination with configurable page sizes
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Dark Mode**: Toggle between light and dark themes with persistence
- **Error Handling**: Comprehensive error pages (404, 401) with professional design
- **Testing**: Comprehensive Vitest unit tests and Cypress E2E tests with 80%+ coverage
- **AWS Deployment**: Automated deployment to S3 + CloudFront with CDK

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **State Management**: Redux Toolkit, React Query (TanStack Query)
- **Routing**: React Router v6 with protected routes
- **Rich Text Editor**: Lexical with custom plugins (WordCount, Mentions, Toolbar)
- **Styling**: Tailwind CSS with dark mode support
- **Testing**: Vitest, Cypress, React Testing Library, jsdom
- **Deployment**: AWS S3, CloudFront, AWS CDK
- **Build Tool**: Vite with TypeScript support
- **Architecture**: Vertical Slice Architecture with Hexagonal patterns

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- AWS CLI (for deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd article-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📋 Available Scripts

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Testing
```bash
npm run test         # Run Vitest unit tests
npm run test:ui      # Run Vitest with UI
npm run test:run     # Run tests once (CI mode)
npm run cypress:open # Open Cypress test runner
npm run cypress:run  # Run Cypress tests headlessly
```

### Deployment
```bash
npm run deploy       # Deploy to AWS (requires AWS CLI)
./deploy.sh          # Alternative deployment script
```

### Code Quality
```bash
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## 🧪 Testing

### Unit Tests (Vitest)

```bash
# Run all unit tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run tests with coverage
npm run test -- --coverage

# Run tests with UI
npm run test:ui
```

### E2E Tests (Cypress)

```bash
# Run Cypress tests in headless mode
npm run cypress:run

# Open Cypress test runner
npm run cypress:open
```

### Test Coverage

The project includes comprehensive tests with **80%+ coverage**:

#### **Unit Tests (Vitest)**
- **Components**: All React components with user interactions
- **Services**: Business logic testing (AuthService, ArticleService)
- **Hooks**: Custom hooks and Redux integration
- **Utils**: Helper functions and utilities
- **Lexical Plugins**: Custom editor plugins

#### **Integration Tests**
- **Redux-React Query**: State management communication
- **API Mocking**: Repository pattern testing
- **Authentication Flow**: Login/logout scenarios

#### **E2E Tests (Cypress)**
- **User Workflows**: Complete article management flows
- **Authentication**: Login, register, logout, protected routes
- **Article Operations**: Create, edit, delete, rate, favorite
- **Error Handling**: 404, 401 pages, network errors
- **Responsive Design**: Mobile and desktop testing

#### **Test Data**
- **Mock Repository**: Comprehensive mock data with 12+ articles
- **Fixtures**: Cypress test data for consistent testing
- **Pagination Testing**: Multiple pages with different filters

## 🚀 Deployment

### AWS Deployment

1. **Configure AWS CLI**
   ```bash
   aws configure
   ```

2. **Deploy infrastructure and application**
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy infrastructure**
   ```bash
   cd aws-cdk
   npm install
   npx cdk deploy
   ```

3. **Upload to S3**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

## 🏗️ Architecture Decisions

### 1. Redux vs React Query

**Decision**: Use both Redux Toolkit and React Query for different purposes.

**Reasoning**:
- **Redux Toolkit**: Manages client-side state (authentication, theme, favorites)
- **React Query**: Handles server state (articles, categories, API caching)
- **Benefits**: Clear separation of concerns, optimal caching, better performance

### 2. Vertical Slice Architecture

**Decision**: Organize code by features rather than technical layers.

**Structure**:
```
src/features/
├── articles/
│   ├── domain/          # Business logic, entities, repositories
│   ├── application/     # Use cases, queries, mutations
│   ├── infrastructure/  # External adapters, API implementations
│   └── presentation/    # React components, pages
├── auth/
└── favorites/
```

**Benefits**:
- High cohesion within features
- Low coupling between features
- Easier maintenance and testing
- Better team collaboration

### 3. Hexagonal Architecture Integration

**Decision**: Apply hexagonal architecture principles within each feature.

**Layers**:
- **Domain**: Pure business logic, entities, value objects
- **Application**: Use cases, application services
- **Infrastructure**: External dependencies, API calls, storage
- **Presentation**: UI components, user interactions

**Benefits**:
- Business logic isolation
- Testable architecture
- Technology independence
- Clear dependency direction

### 4. Lexical Editor Customization

**Decision**: Create custom plugins for enhanced functionality.

**Custom Plugins**:
- **WordCountPlugin**: Real-time word and character counting with live updates
- **MentionsPlugin**: @mention functionality with user suggestions and keyboard navigation
- **ToolbarPlugin**: Custom formatting toolbar with bold, italic, lists, and more
- **FormatPlugin**: Text formatting capabilities
- **ListPlugin**: Ordered and unordered list support

**Benefits**:
- Enhanced user experience with real-time feedback
- Reusable components across the application
- Maintainable code structure with plugin isolation
- Extensible architecture for future enhancements

### 5. Authentication & Authorization

**Decision**: Implement role-based access control with persistent state management.

**Implementation**:
- **Roles**: Admin, Editor, Reader with specific permissions
- **Permissions**: 
  - **Reader**: View articles, rate, favorite
  - **Editor**: All reader permissions + create/edit articles
  - **Admin**: All editor permissions + delete articles
- **State Management**: Redux with localStorage persistence
- **Route Protection**: Protected routes with unauthorized page display
- **Mock Authentication**: Complete mock system for development and testing

### 6. Error Handling Strategy

**Decision**: Implement comprehensive error handling at multiple levels.

**Approach**:
- **API Level**: HTTP status codes, error responses with proper typing
- **Component Level**: Error boundaries, loading states, optimistic updates
- **User Level**: Professional error pages (404, 401) with responsive design
- **Testing Level**: Error scenario testing with Cypress and Vitest
- **State Management**: Error state handling in Redux and React Query
- **UI/UX**: User-friendly error messages with recovery options

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=Article Management
```

### AWS Configuration

For deployment, configure AWS CLI with appropriate permissions:

```bash
aws configure
```

Required AWS permissions:
- S3 (Full access to deployment bucket)
- CloudFront (Distribution management)
- CloudFormation (Stack management)

## 📁 Project Structure

```
article-management-app/
├── src/
│   ├── features/                    # Feature-based modules (Vertical Slice Architecture)
│   │   ├── articles/               # Article management feature
│   │   │   ├── domain/             # Business logic, entities, repositories
│   │   │   │   ├── ArticleService.ts
│   │   │   │   ├── ArticleRepository.ts
│   │   │   │   └── __tests__/      # Domain tests
│   │   │   ├── application/        # Use cases, queries, mutations
│   │   │   │   └── articleQueries.ts
│   │   │   ├── infrastructure/     # External adapters, API implementations
│   │   │   │   ├── MockArticleRepository.ts
│   │   │   │   └── __tests__/      # Infrastructure tests
│   │   │   └── presentation/       # React components, pages
│   │   │       ├── ArticleList.tsx
│   │   │       ├── ArticleCreate.tsx
│   │   │       ├── ArticleEdit.tsx
│   │   │       ├── ArticleDetail.tsx
│   │   │       └── __tests__/      # Component tests
│   │   ├── auth/                   # Authentication feature
│   │   │   ├── domain/
│   │   │   ├── application/
│   │   │   ├── infrastructure/
│   │   │   └── presentation/
│   │   └── favorites/              # Favorites feature
│   ├── shared/                     # Shared components and utilities
│   │   ├── application/            # Shared application logic
│   │   │   ├── store.ts           # Redux store configuration
│   │   │   └── queryClient.ts     # React Query configuration
│   │   ├── domain/                 # Shared domain models
│   │   └── presentation/           # Shared UI components
│   │       ├── components/          # Reusable components
│   │       │   ├── LexicalEditor.tsx
│   │       │   ├── LexicalRenderer.tsx
│   │       │   ├── plugins/       # Custom Lexical plugins
│   │       │   ├── NotFound.tsx
│   │       │   ├── Unauthorized.tsx
│   │       │   └── __tests__/     # Component tests
│   │       ├── slices/            # Redux slices
│   │       ├── hooks.ts           # Custom Redux hooks
│   │       └── AppRouter.tsx      # Route configuration
│   ├── test/                      # Test setup and utilities
│   │   └── setup.ts              # Vitest configuration
│   └── main.tsx                   # Application entry point
├── aws-cdk/                       # AWS infrastructure code
│   ├── app.ts
│   └── deployment.ts
├── cypress/                       # E2E tests
│   ├── e2e/                      # Test files
│   ├── fixtures/                 # Test data
│   └── support/                  # Custom commands
├── public/                        # Static assets
└── dist/                          # Build output
```

## 🎯 Key Features Implementation

### Rich Text Editor (Lexical)
- **Custom Lexical editor** with advanced toolbar
- **Real-time word/character counting** with live updates
- **@mention functionality** with user suggestions and keyboard navigation
- **Format preservation** and HTML rendering with LexicalRenderer
- **Custom plugins**: WordCount, Mentions, Toolbar, Format, List
- **Responsive design** with mobile-optimized toolbar

### State Management
- **Redux Toolkit** for client state (auth, theme, favorites)
- **React Query (TanStack Query)** for server state with caching
- **Optimistic updates** for better UX (favorites, ratings)
- **Persistent state** with localStorage integration
- **Proper loading and error states** throughout the application

### Authentication & Authorization
- **Role-based access control** (Admin, Editor, Reader)
- **Mock authentication system** for development and testing
- **Protected routes** with unauthorized page display
- **State persistence** across browser sessions
- **Permission-based UI** showing/hiding features based on user role

### Pagination & Filtering
- **Efficient pagination** with configurable page sizes
- **Advanced filtering** by category, subcategory, author, rating, favorites
- **Search functionality** across title, content, and excerpt
- **Mock repository** with 12+ articles for comprehensive testing
- **Date range filtering** and sorting capabilities

### Error Handling & UX
- **Professional error pages** (404, 401) with responsive design
- **Comprehensive error boundaries** and loading states
- **User-friendly error messages** with recovery options
- **Optimistic UI updates** for immediate feedback
- **Network error handling** with retry mechanisms

### Responsive Design
- **Mobile-first approach** with Tailwind CSS
- **Dark mode support** with system preference detection
- **Accessible components** with proper ARIA labels
- **Professional UI/UX** with modern design patterns
- **Cross-browser compatibility** and performance optimization

### Testing Strategy
- **Vitest unit tests** for business logic and components
- **Integration tests** for Redux-React Query communication
- **Cypress E2E tests** for complete user workflows
- **Error scenario testing** with comprehensive coverage
- **Mock data** with 12+ articles for consistent testing
- **80%+ test coverage** across all modules

## 🆕 Recent Improvements

### Testing Infrastructure
- **Migration from Jest to Vitest** for better performance and Vite integration
- **Comprehensive test coverage** with 80%+ across all modules
- **Cypress E2E tests** with custom commands and fixtures
- **Mock data expansion** with 12+ articles for realistic testing scenarios
- **Pagination testing** with multiple pages and filter combinations

### Error Handling & UX
- **Professional error pages** (404 Not Found, 401 Unauthorized)
- **Responsive error page design** with modern UI/UX
- **Protected route improvements** with unauthorized page display
- **Comprehensive error boundaries** and loading states

### Authentication System
- **Complete mock authentication** with role-based permissions
- **State persistence** with localStorage integration
- **Role-based UI** showing/hiding features based on user permissions
- **Protected route handling** with proper unauthorized access display

### Rich Text Editor Enhancements
- **Advanced Lexical plugins** with real-time functionality
- **Custom toolbar** with comprehensive formatting options
- **Word count plugin** with live character/word counting
- **Mentions plugin** with user suggestions and keyboard navigation
- **Responsive editor design** optimized for mobile and desktop

### Data Management
- **Expanded mock repository** with 12+ diverse articles
- **Advanced filtering capabilities** by multiple criteria
- **Pagination system** with configurable page sizes
- **Search functionality** across title, content, and excerpt
- **Favorites persistence** with localStorage integration

### Architecture Improvements
- **Vertical Slice Architecture** implementation across all features
- **Hexagonal Architecture** patterns in domain and infrastructure layers
- **TypeScript improvements** with proper type definitions
- **Component organization** with clear separation of concerns
- **Custom hooks** for Redux integration with proper typing

## 🚀 Deployment

### ✅ **Aplicación Desplegada en AWS**

**🌐 URL de Producción:** [http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com/](http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com/)

**📦 Bucket S3:** `article-management-app-20251019231840`  
**🌍 Región:** `us-east-1`  
**🔧 Estado:** ✅ **Activo y Funcionando**

### **🔄 Comandos para Actualizar Deployment**

```bash
# Reconstruir la aplicación
npm run build

# Subir cambios al bucket S3
aws s3 sync dist/ s3://article-management-app-20251019231840 --delete

# Verificar el deployment
curl -I http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com
```

### **📋 Otras Opciones de Deployment**

#### **Opción 1: Netlify**

1. **Instalar Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Desplegar**:
   ```bash
   npm run build
   netlify login
   netlify init
   netlify deploy --prod --dir=dist
   ```

#### **Opción 2: Vercel**

1. **Instalar Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Desplegar**:
   ```bash
   npm run build
   vercel login
   vercel --prod
   ```

#### **Opción 3: GitHub Pages**

1. **Instalar gh-pages**:
   ```bash
   npm install -g gh-pages
   ```

2. **Desplegar**:
   ```bash
   npm run build
   gh-pages -d dist
   ```

### **🔧 Configuración AWS CDK (Para Infraestructura Completa)**

1. **Configurar AWS CDK**:
   ```bash
   cd aws-cdk
   npm install
   npx cdk bootstrap
   npx cdk deploy
   ```

2. **Subir aplicación**:
   ```bash
   aws s3 sync dist/ s3://[bucket-name] --delete
   aws cloudfront create-invalidation --distribution-id [distribution-id] --paths "/*"
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎉 **Deployment Success**

**✅ Aplicación desplegada exitosamente en AWS S3**  
**🌐 URL de Producción:** [http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com/](http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com/)  
**📅 Fecha de Deployment:** 19 de Octubre, 2025  
**🔧 Infraestructura:** AWS S3 + Hosting Web estático  
**📊 Estado:** Activo, estable y funcionando correctamente

### **🔄 Comandos de Actualización**

Para actualizar la aplicación desplegada:

```bash
# 1. Reconstruir la aplicación
npm run build

# 2. Subir cambios al bucket S3
aws s3 sync dist/ s3://article-management-app-20251019231840 --delete

# 3. Verificar el deployment
curl -I http://article-management-app-20251019231840.s3-website-us-east-1.amazonaws.com
```

## 🙏 Acknowledgments

- React team for the excellent framework
- Redux Toolkit team for simplified state management
- Lexical team for the powerful editor
- AWS for cloud infrastructure
- Tailwind CSS for the utility-first CSS framework