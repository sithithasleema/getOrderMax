import React from "react";
import Container from "./components/Container";
import Button from "./components/Button";
import SectionTitle from "./components/SectionTitle";
import FeatureCard from "./components/FeatureCard";
import PricingCard from "./components/PricingCard";
import HeroSection from "./components/HeroSection";
import {
  MdOutlineDashboard,
  MdOutlinePayments,
  MdOutlineShoppingCartCheckout,
  MdOutlineSoupKitchen,
} from "react-icons/md";
import Devices from "./components/Devices";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import Contact from "./components/ContactForm";
import ContactForm from "./components/ContactForm";

export const ORANGE = "bg-[#f97316]"; // Tailwind's orange-500
export const ORANGE_HOVER = "hover:bg-orange-700";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between py-4">
            <div className="flex items-center gap-2 ">
              <a href="#hero">
                {" "}
                <img src="/Order Max.png" alt="" width="200px" />
              </a>
            </div>

            <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
              <a className="hover:text-slate-900" href="#features">
                Features
              </a>
              <a className="hover:text-slate-900" href="#how">
                How it works
              </a>
              <a className="hover:text-slate-900" href="#pricing">
                Pricing
              </a>
              <a className="hover:text-slate-900" href="#contact">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <a
                className="hidden text-sm font-semibold text-slate-700 hover:text-slate-900 md:inline"
                href="#contact"
              >
                {" "}
                <Button>Talk to sales</Button>
              </a>
            </div>
          </div>
        </Container>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden ">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50/60 to-transparent" />
        <Container>
          <HeroSection />
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-14 bg-white ">
        <Container>
          <SectionTitle
            className=""
            title={
              <>
                Why choose <span className="text-orange-600">OrderMax?</span>
              </>
            }
            subtitle="Smart self-service ordering for faster service and happier customers."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard
              icon={<MdOutlineShoppingCartCheckout />}
              title="Self-Service Ordering"
              desc="Your need employees decreases, profits increase, and customers are served faster."
            />
            <FeatureCard
              icon={<MdOutlinePayments />}
              title="Faster & SecurePayments"
              desc="The instant consumption allows you to reduce order time, improve service."
            />
            <FeatureCard
              icon={<MdOutlineSoupKitchen />}
              title="Kitchen-Ready Orders"
              desc="Built for busy kitchens. Orders are sent directly to your kitchen display system or printer, ensuring a smooth workflow and faster preparation times."
            />
            <FeatureCard
              icon={<MdOutlineDashboard />}
              title="Business Dashboard"
              desc="Get real-time insights into sales, peak hours, and best-selling items — all in one simple dashboard."
            />
          </div>
        </Container>
      </section>

      {/* Devices section */}
      <section className="py-14">
        <Container>
          <SectionTitle
            title={
              <>
                Everything You need to{" "}
                <span className="text-orange-600">keep orders moving</span>
              </>
            }
            subtitle="One System. Multiple ordering options."
          />
        </Container>
        <Container>
          <Devices />
        </Container>
      </section>

      {/* How it works */}
      <section id="how" className="bg-white py-14">
        <Container>
          <SectionTitle
            title={
              <>
                One System.{" "}
                <span className="text-orange-600">End-to-end ordering</span>
              </>
            }
            subtitle="Orders flow smoothly from customer to kitchen, with payments and reporting in one place."
          />

          <HowItWorks />

          <section className=" bg-white py-10 mt-14">
            <Container>
              <SectionTitle
                title={
                  <>
                    Big Brands use self-service ordering{" "}
                    <span className="text-orange-600">Now You can too</span>
                  </>
                }
                subtitle="Less waiting. More serving."
              />

              <div className="mt-8 flex flex-wrap items-center justify-center gap-10 text-slate-300">
                <img
                  src="/mcdonalds-png-logo.png"
                  alt="McDonalds"
                  className="h-12 w-auto opacity-80"
                />
                <img
                  src="/starbucks-logo-png.png"
                  alt="Starbucks"
                  className="h-12 w-auto opacity-80"
                />
                <img
                  src="/subway-photo-logo.png"
                  alt="Subway"
                  className="h-12 w-auto opacity-80"
                />
              </div>
            </Container>
          </section>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-14">
        <Container>
          <SectionTitle
            title={
              <>
                Simple pricing.{" "}
                <span className="text-orange-600">No surprises.</span>
              </>
            }
            subtitle=" Buy it once, lease it weekly, or start free with limited options."
          />

          <Pricing />
        </Container>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white py-14">
        <Container>
          <SectionTitle
            title="Have questions?"
            subtitle="Send a message and we’ll get back to you."
          />

          <ContactForm />
        </Container>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <Container>
          <Footer />
        </Container>
      </footer>
    </div>
  );
}
