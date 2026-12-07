
'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import {
  Award,
  Wrench,
  ShieldCheck,
  GraduationCap,
  Headphones,
  Users,
  CheckCircle,
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 text-balance">
            About Shree Mobiles
          </h1>
          <p className="text-xl text-gray-100 text-balance">
            Built on a legacy of mobile repair excellence since 2004
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Story */}
            <div>
              <h2 className="text-4xl font-bold text-tertiary mb-6">
                Our Story
              </h2>

              <p className="text-gray-700 mb-4 leading-relaxed">
                Shree Mobiles was established in 2004 with a vision to provide
                professional mobile repair tools, machines, accessories, and
                technical solutions to India's growing mobile service industry.
              </p>

              <p className="text-gray-700 mb-4 leading-relaxed">
                The company was founded by Mr. Sankaran, a respected pioneer
                in the mobile repair industry and founder of RS Communications,
                one of the earliest mobile service centers in South India.
                Established in Richie's Street, Chennai, during the early years
                of the mobile revolution, RS Communications became known for
                its repair expertise and contribution to technician training.
              </p>

              <p className="text-gray-700 mb-4 leading-relaxed">
                Over the years, Mr. Sankaran has trained and mentored a
                generation of mobile repair technicians, many of whom now
                operate successful repair businesses, service centers, and
                technical training institutes across South India.
              </p>

              <p className="text-gray-700 leading-relaxed">
                This foundation of technical expertise and industry experience
                continues to shape the values and services of Shree Mobiles.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-6">
              {[
                {
                  label: 'Established',
                  value: '2004',
                  description: 'Serving the mobile repair industry',
                },
                {
                  label: 'Our Location',
                  value: 'Chennai',
                  description: 'Mount Road, Tamil Nadu',
                },
                {
                  label: 'Our Speciality',
                  value: 'Repair Tools',
                  description: 'Professional tools and equipment',
                },
                {
                  label: 'Our Reach',
                  value: 'South India',
                  description: 'Supporting repair professionals',
                },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-light rounded-lg p-6 border border-gray-200"
                >
                  <p className="text-gray-600 text-sm mb-2">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Products & Expertise Section */}
      <section className="bg-light py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tertiary mb-4">
              Your Trusted Source for Mobile Repair Tools & Equipment
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Located on Mount Road, Chennai, Shree Mobiles specializes in
              supplying professional mobile repair tools, machines,
              accessories, and spare parts for technicians, service centers,
              and training institutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <Wrench className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-tertiary mb-3">
                Complete Repair Solutions
              </h3>
              <p className="text-gray-600">
                From beginner toolkits to advanced motherboard repair
                equipment and display refurbishment tools, we cater to
                professionals at every level.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-tertiary mb-3">
                Trusted Brands
              </h3>
              <p className="text-gray-600">
                We supply reputed brands including Forward, RF4, Sugon,
                Quick, Mechanic, Korad, YCS, Hoki, Luilon, and Nasan.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-tertiary mb-3">
                Quality & Reliability
              </h3>
              <p className="text-gray-600">
                Our focus is on helping customers choose reliable products
                that improve productivity, accuracy, and repair quality.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-tertiary mb-4">
              Why Professionals Trust Shree Mobiles
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Decades of industry experience, technical knowledge, and
              commitment to the mobile repair community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              {
                icon: Award,
                title: 'Industry Experience',
                description:
                  'Our roots are deeply connected to the growth of the mobile repair industry in South India, giving us a practical understanding of technician requirements.',
              },
              {
                icon: GraduationCap,
                title: 'Technical Knowledge',
                description:
                  'With decades of repair experience behind our business, we help customers select equipment suited to their real-world repair needs.',
              },
              {
                icon: ShieldCheck,
                title: 'Genuine Products',
                description:
                  'We focus on branded products that deliver reliable performance, quality, and long-term value.',
              },
              {
                icon: Wrench,
                title: 'Complete Repair Solutions',
                description:
                  'From beginner toolkits to advanced repair equipment, we provide solutions for every stage of a technician’s professional journey.',
              },
              {
                icon: Headphones,
                title: 'Ongoing Support',
                description:
                  'Beyond tools and machines, we offer accessories, spare parts, and guidance to help customers get the most from their investment.',
              },
              {
                icon: Users,
                title: 'Serving Professionals',
                description:
                  'We support independent technicians, retail service centers, large repair operations, and mobile service training institutes.',
              },
            ].map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={index}
                  className="bg-light rounded-lg border border-gray-200 p-8 text-center"
                >
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-tertiary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Serving South India Section */}
      <section className="bg-light py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold text-tertiary mb-6">
            Serving Technicians Across South India
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            From independent repair technicians and retail service centers
            to large repair operations and mobile service training institutes,
            Shree Mobiles continues to support the professionals who keep
            the industry moving forward.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Our commitment remains the same today as it was from the beginning:
            to provide quality products, trusted guidance, and dependable
            support to the mobile repair community.
          </p>

          <div className="mt-8">
            <p className="text-2xl font-bold text-primary">
              Shree Mobiles
            </p>
            <p className="text-gray-600 mt-2">
              Mount Road, Chennai, Tamil Nadu
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Continuing a legacy of technical excellence since the 1990s.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Find the Right Tools for Your Repair Work
          </h2>
          <p className="text-lg mb-8">
            Explore our collection of professional mobile repair tools,
            machines, accessories, and spare parts.
          </p>
          <a
            href="/products"
            className="inline-block bg-white text-primary font-bold px-8 py-3 rounded-lg hover:bg-light transition-colors"
          >
            Explore Products
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

