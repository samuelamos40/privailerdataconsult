import { Link } from 'wouter';
import { CheckCircle, Clock, Users, Award, ArrowRight, Star } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

/**
 * Bootcamp Page
 * 
 * Design Philosophy: Modern Minimalist
 * - Comprehensive bootcamp information with clear curriculum
 * - Testimonials and success stories
 * - Strong CTA for registration
 */
export default function Bootcamp() {
  const curriculumModules = [
    {
      // week: 'Weeks 1-2',
      title: 'Data Fundamentals',
      topics: ['Introduction to Data Science', 'Statistics Basics', 'Data Types and Structures', 'Excel & Data Tools']
    },
    {
      // week: 'Weeks 3-4',
      title: 'Data Analysis',
      topics: ['Exploratory Data Analysis', 'Data Cleaning & Preparation', 'Descriptive Statistics', 'Data Visualization']
    },
    {
      // week: 'Weeks 5-6',
      title: 'SQL & Databases',
      topics: ['SQL Fundamentals', 'Database Design', 'Complex Queries', 'Data Retrieval & Manipulation']
    },
    {
      // week: 'Weeks 7-8',
      title: 'Python for Data',
      topics: ['Python Basics', 'Libraries (Pandas, NumPy)', 'Data Manipulation', 'Automation & Scripting']
    },
    {
      // week: 'Weeks 9-10',
      title: 'Advanced Analytics',
      topics: ['Regression Analysis', 'Classification Models', 'Predictive Modeling', 'Model Evaluation']
    },
    {
      // week: 'Weeks 11-12',
      title: 'Capstone Project',
      topics: ['Real-World Project', 'Portfolio Development', 'Presentation Skills', 'Career Preparation']
    }
  ];

  const testimonials = [
    {
      name: 'Adeojo Rildwan',
      // role: 'Data Analyst at Tech Corp',
      quote: "This Data Analytics Bootcamp has been a transformative experience! I've gained practical skills in data analysis, visualization. The hands-on projects and expert instructors have helped me unlock my potential. I'm now confident to drive data-driven decisions and take my career to the next level!.",
      rating: 5
    },
    {
      name: 'Aichenede Joy Omonigho',
      // role: 'Analytics Manager',
      quote: "Joining the Privailers Data Analytics Bootcamp was a game-changer for me. The classes were practical, beginner-friendly, and highly impactful. I gained hands-on experience with tools like Excel and I now feel confident analyzing data and drawing meaningful insights. I’m grateful for the clarity and support I received throughout the bootcamp. I highly recommend it to anyone looking to build real data skills.",
      rating: 5
    },
    {
      name: 'ABOWAJE ABOLAJI SAMUEL',
      // role: 'Data Scientist',
      quote: "Privailers data consult really helped build me up from scratch in my data analytics journey. The insightful, educating and task filled  session were really worth it.",
      rating: 4
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/bootcamp-learning.jpg"
              alt="Bootcamp Learning"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#003366]/40"></div>
          </div>

          <div className="container relative z-10 py-24 md:py-32">
            <div className="max-w-2xl">
              <h1 className="text-display-lg text-white mb-4 leading-tight">
                Launch Your Data Career
              </h1>
              <p className="text-body-lg text-white/90 mb-8">
                Our comprehensive courses are designed to equip you with the practical skills and knowledge needed to excel in data analytics and science.
              </p>

              <Link href="#register" className="btn-secondary inline-flex items-center justify-center gap-2">
                Register Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Program Overview */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-2">3 Months</h3>
                <p className="text-body-md text-[#666666]">Intensive, comprehensive curriculum</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-2">Expert Instructors</h3>
                <p className="text-body-md text-[#666666]">Industry professionals with years of experience</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-2">Certification</h3>
                <p className="text-body-md text-[#666666]">Recognized credential upon completion</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-2">Career Support</h3>
                <p className="text-body-md text-[#666666]">Guidance and job placement assistance</p>
              </div>
            </div>

            <div className="bg-[#f5f5f5] p-8 rounded-lg border border-[#e8e8e8]">
              <h2 className="text-heading-lg text-[#003366] mb-4">Program Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  'Hands-on projects with real-world datasets',
                  'Live coding sessions and interactive workshops',
                  'One-on-one mentoring from industry experts',
                  'Portfolio development and GitHub integration',
                  'Networking opportunities with professionals',
                  'Career guidance and interview preparation',
                  'Access to exclusive job board',
                  'Lifetime access to course materials'
                ].map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#17A2B8] flex-shrink-0 mt-1" />
                    <span className="text-body-md text-[#666666]">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section className="py-20 md:py-28 bg-[#f5f5f5]">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-display-md text-[#003366] mb-4">Comprehensive List of courses</h2>
              <p className="text-body-lg text-[#666666] max-w-2xl mx-auto">
                Each of our courses covers everything from fundamentals to advanced techniques, ensuring you're ready for real-world data challenges.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {curriculumModules.map((module, index) => (
                <div key={index} className="p-8 bg-white rounded-lg border border-[#e8e8e8] hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-heading-md text-[#003366]">{module.title}</h3>
                    <span className="text-sm font-semibold text-[#17A2B8] bg-[#17A2B8]/10 px-3 py-1 rounded-full">
                      {module.week}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {module.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex items-start gap-2">
                        <span className="text-[#17A2B8] font-bold mt-1">•</span>
                        <span className="text-body-md text-[#666666]">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-display-md text-[#003366] mb-4">Success Stories</h2>
              <p className="text-body-lg text-[#666666] max-w-2xl mx-auto">
                Hear from our graduates about how our courses transformed their careers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="p-8 bg-[#f5f5f5] rounded-lg border border-[#e8e8e8] hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#17A2B8] text-[#17A2B8]" />
                    ))}
                  </div>

                  <p className="text-body-md text-[#666666] mb-6 italic">
                    "{testimonial.quote}"
                  </p>

                  <div>
                    <p className="font-semibold text-[#003366]">{testimonial.name}</p>
                    {/* <p className="text-body-sm text-[#999999]">{testimonial.role}</p> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Registration Section */}
        <section id="register" className="py-20 md:py-28 bg-[#003366] text-white">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-display-md mb-6">Ready to Transform Your Career?</h2>
              <p className="text-body-lg text-white/90 mb-8">
                Join our next cohort and start your journey to becoming a data professional. Limited spots available!
              </p>

              <div className="bg-white/10 p-8 rounded-lg border border-white/20 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div>
                    <p className="text-sm text-white/70 mb-2">Next Cohort Starts</p>
                    <p className="text-heading-md">January 15, 2025</p>
                  </div>
                  <div>
                    <p className="text-sm text-white/70 mb-2">Duration</p>
                    <p className="text-heading-md">3 Months</p>
                  </div>
                  <div>
                    <p className="text-sm text-white/70 mb-2">Format</p>
                    <p className="text-heading-md">Full-Time</p>
                  </div>
                </div>

                <Link href="/contact" className="btn-secondary w-full text-center inline-flex items-center justify-center gap-2">
                  Register Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <p className="text-body-md text-white/70">
                Have questions? <Link href="/contact" className="text-[#17A2B8] hover:underline">Contact us</Link> for more information.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
