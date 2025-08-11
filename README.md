# Multi-Vendor Digital Products Platform

A **multi-vendor ecommerce platform** for selling **digital products**, built with a modern, production-ready tech stack.  

Each vendor (tenant) gets their **own store**, hosted on a dedicated subdomain, with a full-featured **dashboard** for managing products, media, orders, and payouts.  
The platform supports **categories, tags, filtering, rich product pages, secure payments, a digital library for purchased content, and role-based access control** — all in a **mobile-responsive** interface.

----------

## 🚀 Features

### 🛍 Multi-Vendor, Multi-Tenant Architecture

-   Each user is a **tenant** with their own store at `tenant-name.domain.com`.
    
-   Dedicated **vendor dashboard** to manage:
    
    -   Products
        
    -   Media files
        
    -   Orders
        
    -   Store settings
        

### 📦 Product Management

-   Categories & Subcategories (created by Super Admin)
    
-   Tags for filtering
    
-   Price-based filtering
    
-   Search by product name
    
-   Rich-text product descriptions with **Lexical Editor**
    
-   Product detail page with:
    
    -   Product image
        
    -   Ratings & reviews
        
    -   Add/Remove from cart
        
-   Archive products or make them private (hidden from public storefront)
    

### 💳 Secure Payments & Payouts

-   **Stripe Checkout** for customer payments
    
-   **Stripe Connect** onboarding for vendors
    
-   Platform takes **10% commission** on sales
    
-   Automated payouts to vendors upon purchase
    
-   Fully integrated **Stripe Webhooks** for payment lifecycle events
    

### 📚 Digital Library for Customers

-   Customers can access purchased products in their **Library**
    
-   Products in the Library can include:
    
    -   Special content
        
    -   Documentation
        
    -   Resources & assets
        
-   Ability to leave or update ratings & reviews (affecting overall score)
    

### 🔐 Role-Based Access Control

-   **Super Admin**
    
    -   Full access to all tenant data, products, and settings
        
    -   Manage categories, subcategories, tags
        
    -   Delete products
        
-   **Tenant**
    
    -   Manage their own store, products, and orders
        
    -   Limited access to platform-level settings
        

### 📱 Mobile Responsive UI

-   Fully responsive for mobile, tablet, and desktop
    
-   Clean, modern design using **Tailwind CSS** + **ShadCN Components**
    

----------

## 🛠 Tech Stack

 - **Next.js (App Router)**: Frontend framework with server components, server actions, and advanced routing
- **TypeScript**: Static typing for safer, more maintainable code
- **Tailwind CSS**: Utility-first styling
- **ShadCN UI**: Accessible, polished UI components
- **MongoDB**: Primary database (via Payload)
- **Vercel Blob Storage**: Media file storage
- **Payload CMS**: Self-hosted headless CMS powering the admin panel
- **TanStack React Query**: Data fetching, caching, and mutations
- **tRPC**: End-to-end type-safe APIs
- **Stripe + Stripe Connect**: Payment collection & vendor payouts
- **Lexical Editor**: Rich-text editing for product content
- **Nuqs**: Type-safe search params state management
- **Zustand**: Lightweight state management (cart state)
- **Zod**: Schema validation
- **React Hook Form**: Form handling & validation
- **Bun**: Package management & runtime

----------

## ⚙️ Architecture & Implementation Highlights

-   **Multi-tenant store handling** using subdomain routing
    
-   **Advanced data fetching pattern**:
    
    -   Server-side prefetching
        
    -   Suspense boundaries in client components for instant-feel UI
        
-   **Module-based project structure** for maintainability and scalability
    
-   **Secure session/cookie-based authentication** provided by Payload
    
-   **Low-code customization of admin panel** with Payload's extensible API
    
-   **Webhook listeners** for real-time payment and payout events
    
-   **Consistent, reusable component design** for UI and logic
    

----------

## 📷 Screenshots

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/product-details-page-2.png)

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/category-page.png)

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/product-details-page.png)

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/library-page.png)

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/library-product-details-page.png)

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/checkout-page.png)

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/stripe-hosted-checkout-form.png)

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/admin-dashboard-page.png)

![enter image description here](https://e0s4lvrarmuewecq.public.blob.vercel-storage.com/admin-product-catalog-page.png)

----------

## 🧑‍💻 Getting Started

### Prerequisites

-   Node.js (v18+)
    
-   Bun (package manager)
    
-   MongoDB instance
    
-   Stripe account (with Connect enabled)
    
-   Vercel Blob Storage account
    
-   Environment variables configured (see `.env.example`)
    

### Installation

    # Clone the repository 
    git clone https://github.com/HammadFarooq233/multi-tenant-e-commerce.git
    
    # Navigate into the project  
    cd multi-tenant-e-commerce
    
    Install dependencies
    bun install
    
	# Start development server     
    bun run dev
 

### Environment Variables

Create a `.env.local` file and set the following:

    PAYLOAD_SECRET=
    DATABASE_URI=
    NEXT_PUBLIC_APP_URL=
    STRIPE_SECRET_KEY=
    STRIPE_WEBHOOK_SECRET=
    NEXT_PUBLIC_ROOT_DOMAIN=
    NEXT_PUBLIC_ENABLE_SUBDOMAIN_ROUTING=
    BLOB_READ_WRITE_TOKEN= 

----------

## 📈 Future Improvements

-   Vendor analytics dashboard (sales, revenue, trends)
    
-   Discount & coupon system
    
-   Bulk product import/export
    
-   Product bundling
    
-   Email notifications for orders, payouts, and reviews
