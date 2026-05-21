"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="large"
        background="noise"
        cardStyle="subtle-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Plans",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Elite Gym Saudi"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="ELITE GYM SA"
      description="Transform your life with world-class facilities and expert coaching at Saudi Arabia's premier gym destination."
      buttons={[
        {
          text: "Join Today",
          href: "#pricing",
        },
        {
          text: "Tour Facilities",
          href: "#features",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-gym-room-training-sports_23-2151699508.jpg",
          imageAlt: "Gym interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-strong-guy-trains-gym_1157-13788.jpg",
          imageAlt: "Weights room",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/interior-equipment-modern-gym-close-up-view-suspension-straps-sport-fitness-health_613910-20264.jpg",
          imageAlt: "Cardio area",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-professional-plus-size-dancer-training_23-2150598806.jpg",
          imageAlt: "Yoga studio",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/stretching-exercise-fitness-class_23-2148387773.jpg",
          imageAlt: "Group training",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/wellness-health-lifestyle-workout-graphic-word_53876-21386.jpg",
          imageAlt: "Modern gym facilities",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Redefining ",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/barbell-beauty-woman-slim-body-fitness-gym-logo-ideas-inspiration-logo-design-template-vector-illustration-isolated-white-background_384344-1047.jpg",
          alt: "Elite branding",
        },
        {
          type: "text",
          content: " Fitness in Saudi Arabia",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Expert Personal Trainers",
          description: "Highly qualified coaches dedicated to your success.",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-instructors-gym_329181-14166.jpg",
          imageAlt: "Personal trainer",
        },
        {
          title: "State-of-the-Art Gear",
          description: "Latest equipment from leading industry brands.",
          imageSrc: "http://img.b2bpic.net/free-photo/barbell-weights-rack_23-2147789571.jpg",
          imageAlt: "Gym equipment",
        },
        {
          title: "Diverse Classes",
          description: "Yoga, HIIT, boxing, and more for every skill level.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-sporty-people-bird-dog-exercise-with-instructor_1163-4983.jpg",
          imageAlt: "Group class",
        },
      ]}
      title="Why Choose Elite Gym?"
      description="We offer more than just a workout—we provide an environment for total body and mind transformation."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Monthly",
          price: "300 SAR",
          subtitle: "Perfect for starters",
          features: [
            "Gym Access",
            "Locker Room",
            "Basic Assessment",
          ],
        },
        {
          id: "pro",
          badge: "Best Value",
          price: "750 SAR",
          subtitle: "For fitness enthusiasts",
          features: [
            "Unlimited Classes",
            "Personal Locker",
            "Free Guest Pass",
          ],
        },
        {
          id: "elite",
          badge: "Premium",
          price: "1200 SAR",
          subtitle: "Total wellness",
          features: [
            "1-on-1 Training",
            "Unlimited Access",
            "Nutritional Coaching",
          ],
        },
      ]}
      title="Membership Plans"
      description="Transparent pricing to suit your training frequency."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Ahmed S.",
          role: "Professional",
          company: "Client",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/slate-with-letters-dumbbells-apple-towel_23-2147628650.jpg",
        },
        {
          id: "2",
          name: "Sarah L.",
          role: "Entrepreneur",
          company: "Client",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/shot-cheerful-dark-skinned-girl-holds-fitness-mat-bottle-fresh-water-drinks-exhausted-exercising-looks-right-dressed-active-wear-poses-indoor-motivation-healthy-lifestyle_273609-28016.jpg",
        },
        {
          id: "3",
          name: "Omar F.",
          role: "Student",
          company: "Client",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-posing_23-2148759034.jpg",
        },
        {
          id: "4",
          name: "Fatima A.",
          role: "Professional",
          company: "Client",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-attractive-smiling-woman-doing-sports-morning-sunrise-sea-beach-holding-yoga-mat-bottle-water-healthy-lifestyle-listening-music-earphones-wearing-pink-windbreaker-jacket_285396-5642.jpg",
        },
        {
          id: "5",
          name: "Khalid K.",
          role: "Business Owner",
          company: "Client",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-smiling-woman-pajamas-having-breakfast-kitchen-morning-healthy-lifestyle-eating-apple-listening-music-headphones_285396-4892.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "1000+",
          label: "Active Members",
        },
        {
          value: "15+",
          label: "Expert Coaches",
        },
        {
          value: "5*",
          label: "Average Rating",
        },
      ]}
      title="Member Stories"
      description="Join a growing community of fitness enthusiasts."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Are there ladies-only hours?",
          content: "Yes, we offer dedicated ladies-only training times.",
        },
        {
          id: "q2",
          title: "Can I cancel my membership?",
          content: "Yes, you can pause or cancel following our terms.",
        },
        {
          id: "q3",
          title: "Is parking available?",
          content: "Free private parking is available for all members.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/call-center-manager-providing-guidance-intern-close-up_482257-118001.jpg"
      title="Frequently Asked"
      description="Common questions about our membership and facilities."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Saudi Business Hub",
        "Riyadh Fitness Corp",
        "Dammam Wellness",
        "Jeddah Sportive",
        "Al Khobar Gyms",
        "National Health Initiative",
        "Saudi Athletes Union",
      ]}
      title="Trusted Partners"
      description="Working with leaders in the Saudi health ecosystem."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Join Now"
      title="Start Your Journey"
      description="Sign up to receive a free guest pass for your first visit."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/clinical-reception-with-waiting-room-facility-lobby-registration-counter-used-patients-with-medical-appointments-empty-reception-desk-health-center-checkup-visits_482257-51247.jpg"
      logoText="Elite Gym Saudi"
      columns={[
        {
          title: "Club",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Help",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
