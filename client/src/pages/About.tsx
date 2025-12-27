import { Link } from 'wouter';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

/**
 * About Page
 * 
 * Design Philosophy: Modern Minimalist
 * - Clear presentation of mission, vision, and values
 * - Asymmetric layout with alternating content
 * - Professional imagery with teal accents
 */
export default function About() {
  const values = [
    {
      title: 'Accuracy & Precision',
      description: 'Delivering reliable and meticulously analyzed data insights that you can trust.'
    },
    {
      title: 'Clarity & Simplicity',
      description: 'Translating complex data into understandable and actionable information.'
    },
    {
      title: 'Empowerment',
      description: 'Equipping clients and students with the knowledge and tools to make data-driven decisions.'
    },
    {
      title: 'Innovation',
      description: 'Continuously exploring new data techniques, technologies, and teaching methodologies.'
    },
    {
      title: 'Integrity',
      description: 'Operating with transparency, honesty, and ethical practices in all our work.'
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-[#003366] to-[#004d99] text-white">
          <div className="container">
            <h1 className="text-display-lg mb-6">About Privailers Data Consult</h1>
            <p className="text-body-lg text-white/90 max-w-2xl">
              We are a team of passionate data professionals dedicated to transforming how businesses and individuals harness the power of data.
            </p>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              {/* Mission */}
              <div className="p-8 bg-[#f5f5f5] rounded-lg border border-[#e8e8e8]">
                <h2 className="text-heading-lg text-[#003366] mb-4">Our Mission</h2>
                <p className="text-body-md text-[#666666]">
                  To empower businesses and professionals by providing expert data analysis, comprehensive training, and innovative solutions that drive growth and enable data-driven decision-making.
                </p>
              </div>

              {/* Vision */}
              <div className="p-8 bg-[#f5f5f5] rounded-lg border border-[#e8e8e8]">
                <h2 className="text-heading-lg text-[#003366] mb-4">Our Vision</h2>
                <p className="text-body-md text-[#666666]">
                  To be the trusted partner for data analytics and training, recognized for delivering clarity, accuracy, and transformative insights that help organizations and individuals thrive in an increasingly data-driven world.
                </p>
              </div>
            </div>

            {/* Story Section */}
            <div className="max-w-3xl">
              <h2 className="text-display-md text-[#003366] mb-6">Our Story</h2>
              <div className="space-y-6 text-body-md text-[#666666]">
                <p>
                  Privailers Data Consult was founded with a simple yet powerful belief: that data, when properly analyzed and presented, can unlock tremendous value for businesses and empower individuals to achieve their goals.
                </p>
                <p>
                  Our founder, with a strong background in mathematics and data science, recognized a gap in the market for accessible, high-quality data analysis services and training. What started as a vision has grown into a comprehensive consultancy offering data analysis, bootcamps, and advanced training programs.
                </p>
                <p>
                  Today, we work with businesses of all sizes to transform their data into strategic insights, while simultaneously nurturing the next generation of data professionals through our comprehensive bootcamp and training programs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-20 md:py-28 bg-[#f5f5f5]">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-display-md text-[#003366] mb-4">Our Core Values</h2>
              <p className="text-body-lg text-[#666666] max-w-2xl mx-auto">
                These principles guide every decision we make and every service we provide.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div key={index} className="p-8 bg-white rounded-lg border border-[#e8e8e8] hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-[#17A2B8] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-heading-md text-[#003366] mb-2">{value.title}</h3>
                      <p className="text-body-md text-[#666666]">{value.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div>
                <img
                  src="/images/team-collaboration.jpg"
                  alt="Team Collaboration"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>

              {/* Content */}
              <div>
                <h2 className="text-display-md text-[#003366] mb-6">Our Team</h2>
                <p className="text-body-md text-[#666666] mb-6">
                  Our team consists of experienced data professionals, educators, and consultants who are passionate about helping others succeed. With backgrounds in mathematics, statistics, computer science, and business, we bring diverse perspectives to every project.
                </p>
                <p className="text-body-md text-[#666666] mb-8">
                  We believe in continuous learning and staying at the forefront of data science and analytics. Our commitment to excellence ensures that our clients and students receive the highest quality services and training.
                </p>

                <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                  Connect With Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-[#003366] text-white">
          <div className="container text-center">
            <h2 className="text-display-md mb-6">Let's Work Together</h2>
            <p className="text-body-lg text-white/90 max-w-2xl mx-auto mb-8">
              Whether you're looking for data consulting services or want to develop your skills, we're ready to help you succeed.
            </p>

            <Link href="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
