"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import FeatureCardTen from "@/components/sections/feature/FeatureCardTen";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { Zap, CheckCircle, TrendingUp, DollarSign, Users, BarChart3, Target, Quote, Rocket } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="mediumSizeLargeTitles"
      background="fluid"
      cardStyle="glass-depth"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="FGA Growth"
          navItems={[
            { name: "Services", id: "services" },
            { name: "Results", id: "results" },
            { name: "About", id: "about" },
            { name: "Blog", id: "blog" },
            { name: "Contact", id: "contact" },
          ]}
          bottomLeftText="Results-Driven Growth"
          bottomRightText="hello@fgagrowth.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Predictable Growth Through Expert Paid Ads"
          description="We scale SaaS, agencies, and service businesses through precision Meta and Google Ads strategies. See results or we optimize for free."
          tag="Performance Marketing"
          tagIcon={Zap}
          background={{ variant: "glowing-orb" }}
          buttons={[
            { text: "Get Your Free Growth Audit", href: "#contact" },
            { text: "View Case Studies", href: "#results" },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/a-modern-digital-marketing-dashboard-wit-1772822790669-3948499a.png"
          imageAlt="Marketing Performance Dashboard"
          mediaAnimation="slide-up"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Who We Are"
          tagIcon={CheckCircle}
          title="Transparent ROI & Predictable Customer Acquisition"
          description="FGA Growth is a results-focused digital marketing agency specializing in data-driven paid advertising strategies. We combine precision targeting with creative excellence to deliver measurable revenue growth for SaaS companies, marketing agencies, and service-based businesses. Every campaign is built on transparent reporting and proven expertise in your industry."
          metrics={[
            { value: "17x+", title: "Average ROAS Achieved" },
            { value: "$1M+", title: "Daily Campaign Revenue" },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/team-collaboration-photo-showing-diverse-1772822790935-d86231b4.png"
          imageAlt="FGA Growth Team Collaboration"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="results" data-section="results">
        <TestimonialCardThirteen
          title="Real Growth. Real Numbers."
          description="See how we scale brands using data-driven paid advertising and high-performing creatives."
          tag="Case Studies"
          tagIcon={TrendingUp}
          testimonials={[
            {
              id: "1",              name: "Wess Indumentaria",              handle: "@WeSSArgentina",              testimonial: "From $0 to $42M ARS ($35K USD) in 4 months with 17x ROAS. Fran built a complete system: customer archetypes, creative testing frameworks, and scalable Meta ad campaigns that achieved predictable, profitable growth.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/a-professional-revenue-growth-dashboard--1772822791058-901acb79.png"
            },
            {
              id: "2",              name: "Fashion Jewelry Store",              handle: "@FashionJewels",              testimonial: "Scaled from $51K to $227K monthly revenue with 2.89 ROAS through combined Meta and TikTok advertising strategy. Aggressive scaling maintained profitability through precision targeting and creative optimization.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/a-marketing-dashboard-showing-revenue-sc-1772822791556-116986c7.png"
            },
            {
              id: "3",              name: "High-End Jewelry Store",              handle: "@LuxuryJewels",              testimonial: "Grew monthly revenue from $9K to $32K with 3.27 ROAS by refining creative strategy and optimizing paid acquisition funnel. Premium positioning maintained throughout scaling process.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/marketing-performance-dashboard-displayi-1772822793488-e3dd9ec8.png"
            },
            {
              id: "4",              name: "Gold Jewelry Store",              handle: "@GoldCollection",              testimonial: "Achieved impressive 4.79x ROAS, scaling revenue from $8K to $23K monthly through optimized account structure and creative-first targeting approach. Consistent month-over-month growth maintained.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/gold-jewelry-store-performance-dashboard-1772822791133-335002a7.png"
            },
            {
              id: "5",              name: "Black Friday Success",              handle: "@PeakPerformance",              testimonial: "Generated $1M in revenue during Black Friday campaign with 4.77x ROAS. Our data-driven strategy and creative excellence delivered record-breaking results in a single day.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/black-friday-campaign-success-dashboard--1772822791210-de7168e9.png"
            },
          ]}
          showRating={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Proven Track Record"
          description="Our impact across SaaS, agencies, and service businesses"
          metrics={[
            { id: "1", icon: TrendingUp, title: "Average ROAS", value: "17x+" },
            { id: "2", icon: DollarSign, title: "Revenue Generated", value: "$50M+" },
            { id: "3", icon: Users, title: "Active Clients", value: "150+" },
            { id: "4", icon: Zap, title: "Campaigns Run", value: "1000+" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTen
          title="Our Service Framework"
          description="Three-pillar approach to predictable growth for your business"
          tag="Services"
          features={[
            {
              id: "1",              title: "Expert Paid Ads Management",              description: "Precision Meta and Google Ads strategies designed for your specific audience and goals. We build customer archetypes, test creative variations, and optimize campaigns for maximum ROI.",              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/close-up-of-sophisticated-paid-advertisi-1772822791187-43d993cf.png"
              },
              items: [
                { icon: CheckCircle, text: "Meta Ads Mastery" },
                { icon: CheckCircle, text: "Google Ads Expertise" },
                { icon: CheckCircle, text: "Creative Testing Framework" },
                { icon: CheckCircle, text: "Audience Targeting" },
              ],
              reverse: false,
            },
            {
              id: "2",              title: "Transparent ROI Reporting",              description: "Real-time dashboards and detailed performance reports showing exactly how your ad spend drives revenue. No vanity metrics—only measurable business results and actionable insights.",              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/comprehensive-analytics-and-reporting-da-1772822793716-dacbb11a.png"
              },
              items: [
                { icon: BarChart3, text: "Real-Time Dashboards" },
                { icon: BarChart3, text: "ROI Tracking" },
                { icon: BarChart3, text: "Weekly Reporting" },
                { icon: BarChart3, text: "Actionable Insights" },
              ],
              reverse: true,
            },
            {
              id: "3",              title: "B2B Growth Strategy",              description: "Data-driven customer acquisition strategy tailored to SaaS, agencies, and service businesses. We map customer journeys, refine messaging, and build scalable growth systems.",              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/strategic-growth-planning-visualization--1772822791319-2022db44.png"
              },
              items: [
                { icon: Target, text: "Customer Archetypes" },
                { icon: Target, text: "Growth Funnel Optimization" },
                { icon: Target, text: "Market Research" },
                { icon: Target, text: "Scalable Systems" },
              ],
              reverse: false,
            },
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="SaaS companies, marketing agencies, and service businesses across multiple industries rely on FGA Growth for predictable revenue growth."
          tag="Partners"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "SaaS Platform Co.",            "Digital Marketing Agency",            "E-Commerce Ventures",            "B2B Consulting Firm",            "FinTech Solutions",            "Service Business Pro",            "Growth Accelerator",            "Tech Startup Hub"
          ]}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/minimalist-saas-company-logo-for-a-techn-1772822789875-6f811402.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/professional-saas-company-logo-featuring-1772822789668-82e3026c.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/creative-marketing-agency-logo-with-bold-1772822792070-c35a4057.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/professional-service-business-logo-with--1772822789488-00d80765.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/corporate-service-company-logo-featuring-1772822790037-3e1de912.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/financial-technology-or-fintech-company--1772822790171-fb3c1134.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/e-commerce-or-retail-brand-logo-with-mod-1772822790577-a372def0.png"
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know about FGA Growth's paid advertising and growth strategies"
          tag="FAQs"
          faqs={[
            {
              id: "1",              title: "How does FGA Growth guarantee results?",              content: "We don't just promise results—we deliver them. Our performance-based model means you only pay for measurable outcomes. We start with a free growth audit to identify opportunities, then build custom strategies with transparent ROI tracking. Our average client sees 17x+ ROAS, but every business is unique."
            },
            {
              id: "2",              title: "What makes your approach different from other agencies?",              content: "We specialize exclusively in SaaS, agencies, and service businesses. This deep focus means we understand your unique growth constraints and customer acquisition challenges. We combine expert paid ads management with transparent reporting and data-driven strategy—no vanity metrics, just measurable business results."
            },
            {
              id: "3",              title: "Do you work with startups and early-stage companies?",              content: "Yes. We work with businesses at every stage, from early-stage startups to established enterprises. Our strategies scale with your growth. We've helped companies grow from zero to seven figures through paid advertising. The key is having a clear value proposition and product-market fit."
            },
            {
              id: "4",              title: "What if we don't see results in the first month?",              content: "We provide free optimization if we don't deliver results in your first month. Paid advertising requires time for testing and optimization, but we're confident in our process. We'll continuously refine targeting, creative testing, and campaign structure until we hit your ROI targets."
            },
            {
              id: "5",              title: "How much should we expect to spend on ads?",              content: "Ad spend depends on your industry, goals, and growth stage. We typically recommend starting with $3,000-5,000/month to gather meaningful data. However, we can work with smaller budgets initially. During your free growth audit, we'll recommend an optimal spend level based on your specific business model."
            },
            {
              id: "6",              title: "Can you help with whitelabel or partnership opportunities?",              content: "Absolutely. We work with marketing agencies looking to expand their paid ads capabilities without hiring new staff. Our whitelabel solutions let you offer FGA Growth's expertise to your clients under your brand. Let's discuss partnership opportunities during a strategy call."
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Ready to Scale?"
          title="Schedule Your Free Growth Audit Today"
          description="Let's discuss how FGA Growth can drive predictable revenue growth for your business. No commitment required—just actionable insights and a clear roadmap for scaling your customer acquisition."
          tagIcon={Rocket}
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaFIgcyoyASNedMIiANZ6vWpg2/professional-consultation-meeting-scene--1772822790320-956e6b5b.png"
          imageAlt="Strategy Consultation"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Enter your business email"
          buttonText="Book Audit"
          termsText="By booking a call, you're confirming that you agree with our commitment to transparency and measurable results."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="FGA Growth"
          columns={[
            {
              title: "Services",              items: [
                { label: "Meta Ads", href: "#services" },
                { label: "Google Ads", href: "#services" },
                { label: "Growth Strategy", href: "#services" },
                { label: "Case Studies", href: "#results" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About", href: "#about" },
                { label: "Blog", href: "/blog" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "#contact" },
              ],
            },
            {
              title: "Resources",              items: [
                { label: "ROI Calculator", href: "/calculator" },
                { label: "Industry Guides", href: "/guides" },
                { label: "Free Audit", href: "#contact" },
                { label: "Partner Program", href: "/partners" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Data Security", href: "/security" },
                { label: "Compliance", href: "/compliance" },
              ],
            },
          ]}
          copyrightText="© 2025 FGA Growth | Driving Predictable Revenue Growth"
        />
      </div>
    </ThemeProvider>
  );
}
