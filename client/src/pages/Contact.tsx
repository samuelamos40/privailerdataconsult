import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

/**
 * Contact Page
 * 
 * Design Philosophy: Modern Minimalist
 * - Clean contact form with clear fields
 * - Contact information and social links
 * - Professional layout with teal accents
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "91f17030-221a-4bc7-a883-0a413c495d5b", // <--- Your Key is now here
          ...formData,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        console.error("Form error:", result);
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error("Network error:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-[#003366] to-[#004d99] text-white">
          <div className="container">
            <h1 className="text-display-lg mb-6">Get in Touch</h1>
            <p className="text-body-lg text-white/90 max-w-2xl">
              Have questions? We'd love to hear from you. Contact us today and let's discuss how we can help you achieve your data goals.
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 md:py-28 bg-[#f5f5f5]">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Email */}
              <div className="p-8 bg-white rounded-lg border border-[#e8e8e8] text-center">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-2">Email</h3>
                <a
                  href="privailerdataconsult@gmail.com"
                  className="text-body-md text-[#17A2B8] hover:text-[#003366] transition-colors"
                >
                  privailerdataconsult@gmail.com
                </a>
              </div>

              {/* Phone */}
              <div className="p-8 bg-white rounded-lg border border-[#e8e8e8] text-center">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-2">Phone</h3>
                <a
                  href="tel:+2348143635859"
                  className="text-body-md text-[#17A2B8] hover:text-[#003366] transition-colors"
                >
                  +2348143635859
                </a>
              </div>

              {/* Location */}
              <div className="p-8 bg-white rounded-lg border border-[#e8e8e8] text-center">
                <div className="w-12 h-12 bg-[#17A2B8]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-[#17A2B8]" />
                </div>
                <h3 className="text-heading-md text-[#003366] mb-2">Location</h3>
                <p className="text-body-md text-[#666666]">
                  Available for remote consultations worldwide
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container max-w-2xl">
            <div className="text-center mb-12">
              <h2 className="text-display-md text-[#003366] mb-4">Send us a Message</h2>
              <p className="text-body-lg text-[#666666]">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-body-md font-semibold text-[#003366] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#e8e8e8] rounded-lg focus:outline-none focus:border-[#17A2B8] focus:ring-2 focus:ring-[#17A2B8]/20 transition-colors"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-body-md font-semibold text-[#003366] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#e8e8e8] rounded-lg focus:outline-none focus:border-[#17A2B8] focus:ring-2 focus:ring-[#17A2B8]/20 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-body-md font-semibold text-[#003366] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-[#e8e8e8] rounded-lg focus:outline-none focus:border-[#17A2B8] focus:ring-2 focus:ring-[#17A2B8]/20 transition-colors"
                  placeholder="+1 (234) 567-890"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-body-md font-semibold text-[#003366] mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#e8e8e8] rounded-lg focus:outline-none focus:border-[#17A2B8] focus:ring-2 focus:ring-[#17A2B8]/20 transition-colors"
                >
                  <option value="">Select a subject</option>
                  <option value="consulting">Data Consulting Services</option>
                  <option value="bootcamp">Bootcamp Inquiry</option>
                  <option value="training">Advanced Training</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-body-md font-semibold text-[#003366] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-[#e8e8e8] rounded-lg focus:outline-none focus:border-[#17A2B8] focus:ring-2 focus:ring-[#17A2B8]/20 transition-colors resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-semibold">
                    Thank you! We've received your message and will get back to you soon.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 font-semibold">
                    Something went wrong. Please try again or contact us directly.
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </section>

        {/* Social Links Section */}
        <section className="py-20 md:py-28 bg-[#f5f5f5]">
          <div className="container text-center">
            <h2 className="text-display-md text-[#003366] mb-6">Connect With Us</h2>
            <p className="text-body-lg text-[#666666] max-w-2xl mx-auto mb-8">
              Follow us on social media for updates, insights, and industry news.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://www.linkedin.com/company/110278299/admin/dashboard/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#003366] text-white rounded-lg hover:bg-[#001a33] transition-colors font-semibold"
              >
                LinkedIn
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#003366] text-white rounded-lg hover:bg-[#001a33] transition-colors font-semibold"
              >
                Twitter
              </a>
              <a
                href="https://www.instagram.com/privailersdataconsult/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#003366] text-white rounded-lg hover:bg-[#001a33] transition-colors font-semibold"
              >
                Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
