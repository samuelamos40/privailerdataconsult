import { Link } from 'wouter';
import { BarChart3, Users, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

/**
 * Services Page
 * 
 * Design Philosophy: Modern Minimalist
 * - Comprehensive service offerings with clear descriptions
 * - Asymmetric layout with visual hierarchy
 * - Teal accents on service cards
 */
export default function Services() {
  const services = [
    {
      icon: BarChart3,
      title: 'Data Analysis for Businesses',
      description: 'Transform your business data into strategic insights that drive growth and inform decision-making.',
      features: [
        'Comprehensive data assessment and audit',
        'Custom analysis tailored to your business needs',
        'Clear, actionable insights and recommendations',
        'Ongoing support and consultation'
      ]
    },
    {
      icon: Users,
      title: 'Bootcamps',
      description: 'Comprehensive training programs designed to equip aspiring data professionals with practical skills.',
      features: [
        'Structured curriculum from basics to advanced',
        'Hands-on projects and real-world applications',
        'Expert instruction from industry professionals',
        'Career guidance and networking opportunities'
      ]
    },
    {
      icon: Zap,
      title: 'Advanced Training',
      description: 'Specialized courses for experienced professionals looking to deepen their expertise.',
      features: [
        'Advanced statistical methods and modeling',
        'Machine learning and AI applications',
        'Specialized domain expertise',
        'Certification programs'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Data Science & Modeling',
      description: 'Cutting-edge data science solutions including predictive modeling and advanced analytics.',
      features: [
        'Predictive modeling and forecasting',
        'Machine learning model development',
        'Advanced statistical analysis',
        'Custom algorithm development'
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-[#003366] to-[#004d99] text-white">
          <div className="container">
            <h1 className="text-display-lg mb-6">Our Services</h1>
            <p className="text-body-lg text-white/90 max-w-2xl">
              Comprehensive data solutions designed to meet the unique needs of businesses and professionals at every stage of their journey.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="p-8 border border-[#e8e8e8] rounded-lg hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-[#17A2B8]" />
                    </div>

                    <h3 className="text-heading-lg text-[#003366] mb-3">{service.title}</h3>
                    <p className="text-body-md text-[#666666] mb-6">{service.description}</p>

                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-[#17A2B8] flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs font-bold">✓</span>
                          </div>
                          <span className="text-body-md text-[#666666]">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link href="/contact" className="text-[#17A2B8] hover:text-[#003366] font-semibold inline-flex items-center gap-2 transition-colors">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Service Process Section */}
        <section className="py-20 md:py-28 bg-[#f5f5f5]">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-display-md text-[#003366] mb-4">Our Process</h2>
              <p className="text-body-lg text-[#666666] max-w-2xl mx-auto">
                We follow a structured approach to ensure exceptional results for every project.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Discovery',
                  description: 'We understand your needs, goals, and current situation.'
                },
                {
                  step: '02',
                  title: 'Analysis',
                  description: 'We conduct thorough analysis and develop a tailored strategy.'
                },
                {
                  step: '03',
                  title: 'Implementation',
                  description: 'We execute the plan with precision and attention to detail.'
                },
                {
                  step: '04',
                  title: 'Support',
                  description: 'We provide ongoing support and optimization for success.'
                }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-[#17A2B8] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-heading-md text-[#003366] mb-2">{item.title}</h3>
                  <p className="text-body-md text-[#666666]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-display-md text-[#003366] mb-4">Flexible Pricing Options</h2>
              <p className="text-body-lg text-[#666666] max-w-2xl mx-auto">
                We offer customized pricing based on your specific needs and project scope. Contact us for a detailed quote.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Starter',
                  price: 'Custom',
                  description: 'Perfect for small projects and initial consultations',
                  features: ['Initial data assessment', 'Basic analysis', 'Recommendations report', 'Email support']
                },
                {
                  name: 'Professional',
                  price: 'Custom',
                  description: 'Ideal for ongoing data analysis and consulting',
                  features: ['Comprehensive analysis', 'Custom dashboards', 'Monthly reports', 'Priority support', 'Quarterly reviews']
                },
                {
                  name: 'Enterprise',
                  price: 'Custom',
                  description: 'Complete data solutions for large organizations',
                  features: ['Full data strategy', 'Advanced modeling', 'Real-time dashboards', 'Dedicated support', 'Custom integrations']
                }
              ].map((plan, index) => (
                <div key={index} className="p-8 border border-[#e8e8e8] rounded-lg hover:shadow-lg transition-shadow">
                  <h3 className="text-heading-md text-[#003366] mb-2">{plan.name}</h3>
                  <p className="text-body-lg text-[#17A2B8] font-bold mb-3">{plan.price}</p>
                  <p className="text-body-md text-[#666666] mb-6">{plan.description}</p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#17A2B8] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-xs font-bold">✓</span>
                        </div>
                        <span className="text-body-md text-[#666666]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact" className="btn-outline w-full text-center">
                    Get Quote
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-[#003366] text-white">
          <div className="container text-center">
            <h2 className="text-display-md mb-6">Ready to Get Started?</h2>
            <p className="text-body-lg text-white/90 max-w-2xl mx-auto mb-8">
              Contact us today to discuss how we can help you achieve your data goals.
            </p>

            <Link href="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
