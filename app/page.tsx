import Image from 'next/image';
import { FaBars } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, Button } from '@/components/ui';

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  salePrice?: number;
  images: string[];
  rating?: number;
  reviewCount?: number;
};

const products = [
  { id: '1', name: 'Urban Tee', price: 45, images: ['/placeholder.svg?h=400&w=500'], rating: 4.7, reviewCount: 83 },
  { id: '2', name: 'Minimal Sneaker', price: 120, images: ['/placeholder.svg?h=400&w=500'], rating: 4.9, reviewCount: 61 },
  { id: '3', name: 'Eco Bag', price: 68, images: ['/placeholder.svg?h=400&w=500'], rating: 4.5, reviewCount: 29 },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="py-4 border-b border-[var(--tf-border)] bg-[var(--tf-card)] flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Image src="/placeholder.svg?h=28&w=28" alt="TF" width={28} height={28} className="rounded" />
          <span className="text-lg font-bold text-[var(--tf-accent)]">TenantFlow</span>
        </div>
        <nav>
          <ul className="flex gap-4 text-[var(--tf-muted)]">
            <li><a href="/">Home</a></li>
            <li><a href="/shop">Shop</a></li>
            <li><a href="/cart">Cart</a></li>
            <li><span>Account</span></li>
          </ul>
        </nav>
      </header>

      <section className="pt-12 pb-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            Discover
            <span className="italic text-[var(--tf-muted)]">curated finds</span>
          </h1>
          <p className="text-lg text-[var(--tf-muted)]">
            Hand‑picked pieces for every style.
          </p>
          <div className="mt-4 flex gap-2">
            <Button variant="outline">Men</Button>
            <Button>Women</Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="max-w-6xl mx-auto grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Card key={p.id} className="flex flex-col h-100">
              <Image src={p.images[0]} alt={p.name} width={300} height={250} className="object-cover rounded-t-xl w-full h-48 mb-3" />
              <div className="flex flex-col flex-1">
                <h3 className="font-medium text-sm text-[var(--tf-fg)] line-clamp-2">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  {p.salePrice ? (
                    <span className="line-through text-[var(--tf-muted)]">{p.price}</span>
                    <span className="text-[var(--tf-accent)] font-bold">{p.salePrice}</span>
                  ) : (
                    <span className="text-[var(--tf-accent)] font-bold">{p.price}</span>
                  )}
                </div>
                {p.rating && <span className="text-[var(--tf-muted)] text-xs ml-1">★ {p.rating} ({p.reviewCount})</span>}
              </div>
              <Button className="mt-auto w-full py-2">View</Button>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-6 border-y border-[var(--tf-border)] bg-[var(--tf-card)]">
        <div className="flex flex-wrap gap-2 justify-center">
          ['All', 'Men', 'Women', 'Kids', 'Electronics'].map((c) => (
            <Button key={c} variant="outline" size="sm">
              {c}
            </Button>
          ))
        </div>
        <div className="max-w-2xl mx-auto mt-3 flex gap-2">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--tf-muted)]" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.5 13.5L8 11l-1.5 1.3L4 9.5 3 8.5l1.5-1.3L6 5l1.3 1.5L10 10l1.7-1.7 1.4 1.4z" />
            </svg>
            <input type="text" placeholder="Search…" className="pl w-full rounded-xl bg-[var(--tf-border)] py-2 pl[2.5rem] text-sm" disabled />
          </div>
          <Button size="sm" className="hidden sm:block">
            Go
          </Button>
        </div>
      </section>
    </main>
  );
}