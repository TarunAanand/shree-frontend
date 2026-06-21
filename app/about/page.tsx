'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { CheckCircle, Users, Heart, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 text-balance">About ShreeMobiles</h1>
          <p className="text-xl text-gray-100 text-balance">
            Your trusted partner in premium shopping since 2020
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <h2 className="text-4xl font-bold text-tertiary mb-6">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                ShreeMobiles was founded with a simple mission: to bring premium products
                from trusted brands directly to customers worldwide. What started as a
                small online store has grown into a thriving e-commerce platform serving
                thousands of satisfied customers.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We believe in quality, reliability, and exceptional customer service. Every
                product in our catalog is carefully curated and quality-checked to ensure
                you get the best value for your money.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, we continue to expand our collection and improve our services to
                meet the evolving needs of our customers. Thank you for being part of our
                journey!
              </p>
            </div>

            {/* Stats */}
            <div className="space-y-6">
              {[
                { label: 'Happy Customers', value: '50K+' },
                { label: 'Products Available', value: '10K+' },
                { label: 'Partner Brands', value: '200+' },
                { label: 'Countries Served', value: '35+' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-light rounded-lg p-6 border border-gray-200"
                >
                  <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold text-primary">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-light py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tertiary mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do at ShreeMobiles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: CheckCircle,
                title: 'Quality First',
                description:
                  'We prioritize quality in every product and service we offer.',
              },
              {
                icon: Users,
                title: 'Customer Focus',
                description:
                  'Your satisfaction and happiness is our top priority.',
              },
              {
                icon: Heart,
                title: 'Integrity',
                description:
                  'We operate with honesty and transparency in all dealings.',
              },
              {
                icon: Zap,
                title: 'Innovation',
                description:
                  'We continuously improve and adapt to serve you better.',
              },
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-gray-200 p-8 text-center"
                >
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-tertiary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tertiary mb-4">Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the dedicated professionals behind ShreeMobiles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'CEO & Founder',
                bio: 'Visionary leader with 15+ years of e-commerce experience.',
              },
              {
                name: 'Michael Chen',
                role: 'Chief Operations Officer',
                bio: 'Expert in supply chain and logistics optimization.',
              },
              {
                name: 'Emily Rodriguez',
                role: 'Head of Customer Service',
                bio: 'Passionate about delivering exceptional customer experiences.',
              },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-light rounded-lg border border-gray-200 p-8 text-center"
              >
                <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-3xl font-bold">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-tertiary mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-lg mb-8">
            Start shopping today and experience the ShreeMobiles difference
          </p>
          <a
            href="/products"
            className="inline-block bg-white text-primary font-bold px-8 py-3 rounded-lg hover:bg-light transition-colors"
          >
            Shop Now
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
