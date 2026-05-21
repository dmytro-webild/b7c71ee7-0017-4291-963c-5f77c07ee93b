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
          name: "Home",          id: "hero"},
        {
          name: "About",          id: "about"},
        {
          name: "FAQ",          id: "faq"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="RIWAJ Fabrics"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="RIWAJ"
      description="Premium textiles and exquisite fabrics for your bespoke clothing needs."
      buttons={[
        { text: "View Collection", href: "#features" },
        { text: "Contact Us", href: "#contact" },
      ]}
      slides={[
        { imageSrc: "http://img.b2bpic.net/free-photo/rolls-colorful-fabric-textile-shop_23-2148151528.jpg", imageAlt: "Fabric collection" },
        { imageSrc: "http://img.b2bpic.net/free-photo/colorful-fabrics-textile-factory_23-2148151532.jpg", imageAlt: "Textile textures" },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        { type: "text", content: "The Essence of " },
        { type: "text", content: "Fine Fabrics" },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        { title: "Premium Silk", description: "High-quality silk for luxury garments.", imageSrc: "http://img.b2bpic.net/free-photo/silk-fabric-texture_23-2148467262.jpg" },
        { title: "Cotton & Linen", description: "Breathable, everyday fabrics of premium quality.", imageSrc: "http://img.b2bpic.net/free-photo/linen-fabric-textures_23-2148567262.jpg" },
        { title: "Custom Prints", description: "Unique patterns for your creative designs.", imageSrc: "http://img.b2bpic.net/free-photo/colorful-patterned-fabric_23-2148967262.jpg" },
      ]}
      title="Our Fabric Collections"
      description="Discover a world of textures, colors, and quality materials."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        { id: "starter", badge: "Essentials", price: "Varied", subtitle: "Daily wear fabrics", features: ["Cotton options", "Mixed blends", "Standard cuts"] },
        { id: "premium", badge: "Premium", price: "Contact for rates", subtitle: "Exquisite collections", features: ["Imported Silk", "Designer patterns", "Priority service"] },
      ]}
      title="Quality Pricing"
      description="Tailored pricing for individual and bulk orders."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        { id: "1", name: "Layla R.", role: "Designer", company: "Fashion Boutique", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/fashion-designer-working_23-2148759034.jpg" },
      ]}
      kpiItems={[
        { value: "500+", label: "Fabric Types" },
        { value: "15+", label: "Years Experience" },
        { value: "5*", label: "Customer Satisfaction" },
      ]}
      title="From Our Clients"
      description="See what local designers and tailors say about RIWAJ fabrics."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        { id: "q1", title: "Do you offer international shipping?", content: "We primarily ship within the GCC region." },
        { id: "q2", title: "Can I get fabric samples?", content: "Yes, we provide swatch kits upon request." },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/textile-shop-assistant-helping-customer_23-2148567262.jpg"
      title="Common Questions"
      description="Everything you need to know about shopping with RIWAJ."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={["Fashion Weekly", "Saudi Textiles Assoc", "Design Daily", "Artisan Crafts", "Regional Fashion Hub"]}
      title="Trusted by Industry Experts"
      description="Collaborating with top-tier fashion designers across the region."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{ variant: "gradient-bars" }}
      tag="Contact Us"
      title="Get in Touch"
      description="Visit our showroom or send us a message for special orders and wholesale inquiries."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/textile-shop-interior_23-2148151528.jpg"
      logoText="RIWAJ Fabrics"
      columns={[
        { title: "Shop", items: [{ label: "Catalog", href: "#features" }, { label: "Locations", href: "#contact" }] },
        { title: "Support", items: [{ label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }] },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
