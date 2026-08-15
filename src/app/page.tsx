import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">Commerce Platform</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/sign-in" className="text-sm font-medium hover:underline">
              Sign In
            </Link>
            <Link 
              href="/sign-up" 
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Start Free Trial
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="container py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
            Build Your Online Store in Minutes
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            The all-in-one e-commerce platform for modern merchants. 
            Create beautiful storefronts, manage products, process payments, 
            and grow your business.
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              href="/sign-up" 
              className="rounded-md bg-primary px-8 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90"
            >
              Start 14-Day Free Trial
            </Link>
            <Link 
              href="#features" 
              className="rounded-md border border-border px-8 py-3 text-base font-medium hover:bg-muted"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Features */}
        <div id="features" className="mt-32 grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Multi-Store Management</h3>
            <p className="text-muted-foreground">
              Create and manage multiple stores from a single dashboard. 
              Each store gets its own customizable storefront.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Powerful Product Management</h3>
            <p className="text-muted-foreground">
              Manage products with variants, track inventory, organize collections, 
              and optimize for search engines.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Secure Payments</h3>
            <p className="text-muted-foreground">
              Accept payments worldwide with Stripe integration. 
              PCI compliant and fraud protected.
            </p>
          </div>
        </div>

        {/* Pricing Preview */}
        <div className="mt-32">
          <h2 className="text-3xl font-bold text-center mb-12">Simple, Transparent Pricing</h2>
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            <div className="rounded-lg border bg-card p-8 shadow-sm">
              <h3 className="text-xl font-semibold">Starter</h3>
              <p className="text-3xl font-bold mt-4">$29<span className="text-base font-normal text-muted-foreground">/mo</span></p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li>✓ Up to 100 products</li>
                <li>✓ 1 staff account</li>
                <li>✓ Basic analytics</li>
                <li>✓ 24/7 support</li>
              </ul>
              <Link 
                href="/sign-up?plan=starter" 
                className="mt-8 block w-full rounded-md border border-primary text-center py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Get Started
              </Link>
            </div>
            <div className="rounded-lg border-2 border-primary bg-card p-8 shadow-md relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                Most Popular
              </span>
              <h3 className="text-xl font-semibold">Growth</h3>
              <p className="text-3xl font-bold mt-4">$79<span className="text-base font-normal text-muted-foreground">/mo</span></p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li>✓ Up to 5,000 products</li>
                <li>✓ 5 staff accounts</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Discounts & coupons</li>
                <li>✓ Priority support</li>
              </ul>
              <Link 
                href="/sign-up?plan=growth" 
                className="mt-8 block w-full rounded-md bg-primary text-center py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Get Started
              </Link>
            </div>
            <div className="rounded-lg border bg-card p-8 shadow-sm">
              <h3 className="text-xl font-semibold">Pro</h3>
              <p className="text-3xl font-bold mt-4">$199<span className="text-base font-normal text-muted-foreground">/mo</span></p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li>✓ Unlimited products</li>
                <li>✓ Unlimited staff</li>
                <li>✓ Advanced reporting</li>
                <li>✓ Custom integrations</li>
                <li>✓ Dedicated support</li>
              </ul>
              <Link 
                href="/sign-up?plan=pro" 
                className="mt-8 block w-full rounded-md border border-primary text-center py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50 mt-32">
        <div className="container py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:underline">Features</Link></li>
                <li><Link href="#pricing" className="hover:underline">Pricing</Link></li>
                <li><Link href="#" className="hover:underline">Changelog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:underline">About</Link></li>
                <li><Link href="#" className="hover:underline">Blog</Link></li>
                <li><Link href="#" className="hover:underline">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:underline">Documentation</Link></li>
                <li><Link href="#" className="hover:underline">Help Center</Link></li>
                <li><Link href="#" className="hover:underline">API Reference</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:underline">Privacy</Link></li>
                <li><Link href="#" className="hover:underline">Terms</Link></li>
                <li><Link href="#" className="hover:underline">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Commerce Platform. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
