import { Link } from 'wouter';
import { ArrowRight, BarChart3, Users, Zap } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

/**
 * Home Page
 * 
 * Design Philosophy: Modern Minimalist with Data Visualization Accents
 * - Hero section with data-themed background image
 * - Asymmetric layout with alternating content blocks
 * - Generous whitespace and clear visual hierarchy
 * - Teal accent colors for CTAs and highlights
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/hero-data-analytics.jpg"
              alt="Data Analytics Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#003366]/40"></div>
          </div>

          <div className="container relative z-10 py-24 md:py-32">
            <div className="max-w-2xl">
              <h1 className="text-display-lg text-white mb-4 leading-tight">
                Empowering Insight. Driving Growth.
              </h1>
              <p className="text-body-lg text-white/90 mb-8">
                Transform your data into actionable insights with Privailers Data Consult. We provide expert data analysis, comprehensive bootcamps, and advanced training to help businesses and professionals thrive in the data-driven world.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services" className="btn-secondary inline-flex items-center justify-center gap-2">
                  Explore Services
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/bootcamp" className="btn-outline inline-flex items-center justify-center gap-2 border-white text-white hover:bg-white hover:text-[#003366]">
                  Join Bootcamp
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-display-md text-[#003366] mb-4">Why Choose Privailers?</h2>
              <p className="text-body-lg text-[#666666] max-w-2xl mx-auto">
                We combine expertise, clarity, and empowerment to deliver exceptional results for our clients and students.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="p-8 border border-[#e8e8e8] rounded-lg hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-3">Data-Driven Insights</h3>
                <p className="text-body-md text-[#666666]">
                  We transform complex data into clear, actionable insights that drive business growth and informed decision-making.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-8 border border-[#e8e8e8] rounded-lg hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-3">Expert Training</h3>
                <p className="text-body-md text-[#666666]">
                  Learn from experienced professionals through our comprehensive bootcamps and advanced training programs.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-8 border border-[#e8e8e8] rounded-lg hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-3">Innovation First</h3>
                <p className="text-body-md text-[#666666]">
                  We stay at the forefront of data science and analytics, continuously exploring new techniques and technologies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview Section */}
        <section className="py-20 md:py-28 bg-[#f5f5f5]">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="order-2 md:order-1">
                <img
                  src="/images/business-consulting.jpg"
                  alt="Business Consulting"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>

              {/* Content */}
              <div className="order-1 md:order-2">
                <h2 className="text-display-md text-[#003366] mb-6">Our Services</h2>
                <p className="text-body-lg text-[#666666] mb-6">
                  We offer a comprehensive range of services tailored to meet the unique needs of businesses and professionals.
                </p>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#17A2B8] flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#003366] mb-1">Data Analysis for Businesses</h4>
                      <p className="text-[#666666] text-sm">Transform your business data into strategic insights.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#17A2B8] flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#003366] mb-1">Bootcamps & Training</h4>
                      <p className="text-[#666666] text-sm">Comprehensive programs for aspiring data professionals.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#17A2B8] flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#003366] mb-1">Advanced Training</h4>
                      <p className="text-[#666666] text-sm">Specialized courses for experienced professionals.</p>
                    </div>
                  </li>
                </ul>

                <Link href="/services" className="btn-primary inline-flex items-center gap-2">
                  View All Services
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Bootcamp Preview Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <h2 className="text-display-md text-[#003366] mb-6">Launch Your Data Career</h2>
                <p className="text-body-lg text-[#666666] mb-6">
                  Our bootcamps are designed to equip you with practical skills and knowledge needed to excel in data analytics and science.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#17A2B8] flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#003366] mb-1">Comprehensive Curriculum</h4>
                      <p className="text-[#666666] text-sm">From fundamentals to advanced techniques in data analysis.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#17A2B8] flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#003366] mb-1">Hands-On Projects</h4>
                      <p className="text-[#666666] text-sm">Real-world projects that build your portfolio.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#17A2B8] flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#003366] mb-1">Career Support</h4>
                      <p className="text-[#666666] text-sm">Guidance and resources to advance your career.</p>
                    </div>
                  </div>
                </div>

                <Link href="/bootcamp" className="btn-secondary inline-flex items-center gap-2">
                  Explore Bootcamp
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Image */}
              <div>
                <img
                  src="/images/bootcamp-learning.jpg"
                  alt="Bootcamp Learning"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-[#003366] text-white">
          <div className="container text-center">
            <h2 className="text-display-md mb-6">Ready to Transform Your Data?</h2>
            <p className="text-body-lg text-white/90 max-w-2xl mx-auto mb-8">
              Join us on a journey to unlock the power of data. Whether you're looking for consulting services or want to develop your skills, we're here to help.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/bootcamp" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-[#003366] transition-colors">
                Join Our Bootcamp
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
