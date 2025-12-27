import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

/**
 * NotFound Page (404)
 * 
 * Design Philosophy: Modern Minimalist
 * - Clean, professional 404 page
 * - Clear navigation back to home
 */
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1 flex items-center justify-center py-20">
        <div className="container text-center max-w-2xl">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-[#17A2B8] mb-4">404</h1>
            <h2 className="text-display-md text-[#003366] mb-4">Page Not Found</h2>
            <p className="text-body-lg text-[#666666] mb-8">
              Sorry, the page you are looking for does not exist. It may have been moved or deleted.
            </p>
          </div>

          <Link href="/" className="btn-primary inline-flex items-center justify-center gap-2">
            Back to Home
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
