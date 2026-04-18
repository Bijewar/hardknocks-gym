'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MessageCircle, Dumbbell, Users, Zap, Trophy, MapPin, Phone } from 'lucide-react';
import OwnerPhysiqueSlider from '@/components/OwnerPhysiqueSlider';

export default function Home() {
  const [hoveredMembership, setHoveredMembership] = useState<string | null>(null);

  const whatsappNumber = '7869205880';
  const whatsappMessage = 'Hi! I\'m interested in learning more about HARDKNOCKS premium gym membership.';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const memberships = [
    {
      id: 'starter',
      name: 'Starter',
      price: '₹2000',
      period: '/3months',
      features: [
        'Access to all equipment',
        'Basic gym amenities',
      ]
    },
    {
      id: 'elite',
      name: 'Elite',
      price: '₹2500',
      period: '/3months',
      features: [
        'Everything in Starter',
        'Personal trainer sessions (2x/month)',
        'Nutrition consultation',
      ],
      featured: true
    },
    {
      id: 'champion',
      name: 'Champion',
      price: '₹3000',
      period: '/month',
      features: [
        'Everything in Elite',
        'Unlimited personal training',
        'Custom meal plans',
      ]
    }
  ];

  const facilities = [
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: 'Premium Equipment',
      description: 'State-of-the-art strength training equipment and free weights'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Expert Trainers',
      description: 'Certified professionals ready to guide your fitness journey'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Group Classes',
      description: 'Dynamic cardio, strength, and specialty fitness classes'
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Results Focused',
      description: 'Proven track record of transforming physiques and building strength'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-accent-foreground" />
            </div>
            <span className="text-xl font-bold text-accent">HARDKNOCKS</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#facilities" className="hover:text-accent transition">Facilities</a>
            <a href="#owner" className="hover:text-accent transition">The Owner</a>
            <a href="#memberships" className="hover:text-accent transition">Memberships</a>
            <a href="#contact" className="hover:text-accent transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/gym-hero.jpg"
            alt="HARDKNOCKS Gym"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 text-white text-balance">
              FORGE YOUR <span className="text-accent">POWER</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 text-pretty">
              Join the elite community of strength athletes at HARDKNOCKS. Transform your body, strengthen your mind, and unleash your potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 w-full sm:w-auto">
                  <MessageCircle className="w-5 h-5" />
                  Join Now on WhatsApp
                </Button>
              </a>
              <a href="#facilities">
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 w-full sm:w-auto">
                  Learn More
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-16 sm:py-20 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-center">World-Class Facilities</h2>
          <p className="text-center text-muted-foreground mb-10 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base">
            Everything you need to achieve your fitness goals, all under one roof.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, idx) => (
              <Card key={idx} className="bg-background border-border p-6 hover:border-accent transition">
                <div className="text-accent mb-4">{facility.icon}</div>
                <h3 className="text-xl font-bold mb-2">{facility.title}</h3>
                <p className="text-muted-foreground text-sm">{facility.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Image Section */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-72 sm:h-96 rounded-lg overflow-hidden">
              <Image
                src="/one.webp"
                alt="Strength Training"
                fill
                className="object-cover hover:scale-105 transition duration-300"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Build Unmatched Strength</h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-4">
                Our strength training programs are designed by elite coaches and refined through years of experience transforming physiques. Whether you&apos;re a beginner or an advanced lifter, we have the perfect program for you.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base">Progressive overload training methodology</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base">Personalized program design</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span className="text-sm sm:text-base">Form coaching and technique refinement</span>
                </li>
              </ul>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground w-fit">
                  Start Your Journey
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Owner's Physique Section */}
      <section id="owner" className="py-16 sm:py-20 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-center">
            Built by the <span className="text-accent">Owner</span>
          </h2>
          <p className="text-center text-muted-foreground mb-10 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base">
            Our founder doesn&apos;t just coach — he lives it. Every rep, every meal, every transformation starts here.
          </p>
          <OwnerPhysiqueSlider />
        </div>
      </section>

      {/* Memberships Section */}
      <section id="memberships" className="py-16 sm:py-20 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-center">Membership Plans</h2>
          <p className="text-center text-muted-foreground mb-10 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base">
            Choose the perfect plan for your fitness goals
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
            {memberships.map((plan) => (
              <Card
                key={plan.id}
                className={`relative border transition ${
                  plan.featured
                    ? 'border-accent bg-background md:scale-105'
                    : 'border-border bg-background hover:border-accent'
                } p-6 sm:p-8`}
                onMouseEnter={() => setHoveredMembership(plan.id)}
                onMouseLeave={() => setHoveredMembership(null)}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-bold whitespace-nowrap">
                    MOST POPULAR
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-accent">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-accent flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button
                    className={`w-full ${
                      plan.featured
                        ? 'bg-accent hover:bg-accent/90 text-accent-foreground'
                        : 'border border-accent text-accent hover:bg-accent/10'
                    }`}
                    variant={plan.featured ? 'default' : 'outline'}
                  >
                    Get Started
                  </Button>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 sm:py-20 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 sm:mb-12 text-center">Our Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative h-72 sm:h-96 rounded-lg overflow-hidden group cursor-pointer">
              <Image
                src="/gym-cardio.jpg"
                alt="Cardio Equipment"
                fill
                className="object-cover group-hover:scale-110 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-center justify-center">
                <h3 className="text-xl sm:text-2xl font-bold text-white">Cardio Section</h3>
              </div>
            </div>
            <div className="relative h-72 sm:h-96 rounded-lg overflow-hidden group cursor-pointer">
              <Image
                src="/gym-trainer.jpg"
                alt="Personal Training"
                fill
                className="object-cover group-hover:scale-110 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-center justify-center">
                <h3 className="text-xl sm:text-2xl font-bold text-white">Personal Training</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-background border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Ready to Transform?</h2>
          <p className="text-base sm:text-xl text-muted-foreground mb-8">
            Join thousands of athletes who have already transformed their lives at HARDKNOCKS.
          </p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
              <MessageCircle className="w-5 h-5" />
              Message Us on WhatsApp
            </Button>
          </a>
        </div>
      </section>

      {/* Contact Section */}
   <section id="contact" className="py-16 sm:py-20 bg-card border-t border-border">
  <div className="max-w-7xl mx-auto px-4 sm:px-6">
    <h2 className="text-3xl sm:text-4xl font-bold mb-10 sm:mb-12 text-center">
      Get In Touch
    </h2>

    {/* 🔥 IMPORTANT: items-stretch */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto items-stretch">

      {/* Location Card */}
      <Card className="bg-background border-border p-6 text-center flex flex-col justify-between">
        <div>
          <div className="bg-accent/20 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-accent" />
          </div>

          <h3 className="text-lg font-bold mb-2">Location</h3>

          <p className="text-muted-foreground text-sm">
            Prabhat Square, C22, above Ondoor, Bhopal, MP
          </p>
        </div>

        <a
          href="https://maps.app.goo.gl/R3YzfJJsHkYJMjFv5"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6"
        >
          <Button className="w-full border-accent text-accent hover:bg-accent/10" variant="outline">
            Get Directions
          </Button>
        </a>
      </Card>

      {/* WhatsApp Card */}
      <Card className="bg-background border-border p-6 text-center flex flex-col justify-between">
        <div>
          <div className="bg-accent/20 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-accent" />
          </div>

          <h3 className="text-lg font-bold mb-2">WhatsApp</h3>

          <p className="text-muted-foreground text-sm">
            Chat with us instantly
          </p>
        </div>

        <a
          href="https://wa.me/917869205880"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6"
        >
          <Button className="w-full border-accent text-accent hover:bg-accent/10" variant="outline">
            Chat on WhatsApp
          </Button>
        </a>
      </Card>

      {/* Phone Card */}
      <Card className="bg-background border-border p-6 text-center flex flex-col justify-between">
        <div>
          <div className="bg-accent/20 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Phone className="w-8 h-8 text-accent" />
          </div>

          <h3 className="text-lg font-bold mb-2">Phone</h3>

          <p className="text-muted-foreground text-sm">
            +91 78692 05880
          </p>
        </div>

        <a href="tel:+917869205880" className="mt-6">
          <Button className="w-full border-accent text-accent hover:bg-accent/10" variant="outline">
            Call Now
          </Button>
        </a>
      </Card>

    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 text-center text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sm sm:text-base">&copy; 2026 HARDKNOCKS Gym. All rights reserved.</p>
          <p className="mt-2 text-xs sm:text-sm">Transform your body. Strengthen your mind. Unleash your potential.</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-accent hover:bg-accent/90 text-accent-foreground p-4 rounded-full shadow-lg flex items-center justify-center z-40 transition group"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition" />
      </a>
    </div>
  );
}