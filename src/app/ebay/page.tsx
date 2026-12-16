import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import TrustSection from '@/components/TrustSection';
import FeaturesSection from '@/components/FeaturesSection';
import PricingSection from '@/components/PricingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';

export default function EbayPage() {
    const heroSlides = [
        {
            title1: "eBay Seller",
            title2: "Automation Software",
            title3: "for Multi-Channel Management",
            description: "Unify and simplify your eBay operations with WallTik. Automatically sync product listings, orders, and inventory across eBay, Amazon, and Walmart from one dashboard.",
            image: "https://res.cloudinary.com/dqg6ernew/image/upload/v1748777009/Generated_Image_5juua25juua25juu_oir8l2.png",
            url: 'https://dashboard.walltik.com',
            button: "Start Free Trial"
        },
        {
            title1: "Multi-Channel",
            title2: "eBay Management",
            title3: "Dashboard",
            description: "Consolidate eBay, Amazon, and Walmart operations in one unified software system. Automate order processing, inventory sync, and track performance across all platforms.",
            image: "https://res.cloudinary.com/dqg6ernew/image/upload/v1748687994/Gemini_Generated_Image_cjtogqcjtogqcjto_vfpqeo.png",
            url: '/pricing',
            button: "See pricing"
        }
    ];

    const features = [
        {
            badge: "FULFILLMENT",
            title: "Sync Product Listings and Orders from eBay Automatically",
            description: "Automatically sync product listings and orders from eBay. Track order status, shipping progress, and customer messages in one dashboard. Automate order tagging, sorting, and batch actions.",
            image: "https://res.cloudinary.com/dqg6ernew/image/upload/v1748687994/Gemini_Generated_Image_cjtogqcjtogqcjto_vfpqeo.png"
        },
        {
            badge: "AI TOOL",
            title: " Consolidate Multichannel Operations in One Software System",
            description: "Streamline operations by managing eBay, Amazon, and Walmart in one unified software system. Automate order tagging, sorting, and batch actions. Track order status, shipping progress, and customer messages in one dashboard.",
            image: "https://res.cloudinary.com/dqg6ernew/image/upload/v1748688026/Gemini_Generated_Image_p73roep73roep73r_ukd9rs.png"
        },
        {
            badge: "MULTI-SHOP",
            title: "Instant Insights for Smarter Sourcing Decisions",
            description: "Make smarter sourcing decisions with instant price and stock insights. Enter or bulk upload eBay product URLs to check real-time availability. Set price alerts and compare listings with Amazon or Walmart to uncover profitable arbitrage opportunities.",
            image: "https://res.cloudinary.com/dqg6ernew/image/upload/v1748688181/Gemini_Generated_Image_7tf4lc7tf4lc7tf4_kasfty.png"
        }
    ];

    return (
        <div className="min-h-screen">
            <Header />
            <main>
                <HeroSection slides={heroSlides} />
                <FeaturesSection features={features} />
                <PricingSection />
                <TestimonialsSection />
                <FAQSection />
            </main>
            <Footer />
        </div>
    );
}
