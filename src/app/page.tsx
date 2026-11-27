import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Gauge, MapPin, Shield, Star, Wrench, Zap, Code } from "lucide-react";
import WhatsAppWidget from "./components/WhatsAppWidget";
import NotificationBanner from "@/components/notification-banner";
import { business } from "@/lib/business";

const title = "BMW & MINI Specialist in Tipperary";
const description = "M Coding in Ardfinnan, Co. Tipperary provides BMW and MINI servicing, diagnostics, coding, CarPlay retrofits and performance remapping. Book an appointment.";

export const metadata: Metadata = {
  title: `${title} | M Coding Ireland`,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    images: [{ url: "/servicing-workshop.jpg", alt: "BMW in the M Coding workshop" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/servicing-workshop.jpg"],
  },
};

export default function Home() {
  return (
    <div className="pt-20">
      <WhatsAppWidget />
      <NotificationBanner />
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden py-16 md:py-20">
        <Image
          src="/bmw-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />

        <div className="container relative mx-auto px-4 text-center lg:px-8">
          <Link
            href="/contact#location"
            className="mb-6 inline-block rounded-full border border-blue-500/30 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-red-600/20 px-4 py-2 text-sm font-semibold text-white hover:border-blue-400/60"
          >
            {business.locality} · {business.eircode}
          </Link>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-7xl lg:text-8xl">
            Premium BMW &amp; MINI
            <br />
            <span className="text-gradient">Specialist</span>
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-300 md:text-2xl">
            BMW and MINI servicing, diagnostics, coding, CarPlay retrofits and performance remapping in Co. Tipperary.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact#enquiry"
              className="group flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 px-6 py-4 text-lg font-semibold text-white shadow-xl shadow-blue-500/30 transition-all hover:opacity-90 sm:px-8"
            >
              <span>Book Your BMW or MINI Service</span>
              <ArrowRight size={20} className="shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/products"
              className="rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Explore Services
            </Link>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
            <Link
              href="/bmw-registration"
              className="group animate-subtle-pulse rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:animate-none hover:border-blue-500/30 hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/30"
            >
              <Shield size={32} className="mx-auto mb-3 text-blue-500 transition-transform group-hover:scale-110" />
              <div className="mb-2 text-3xl font-bold text-white">BMW Registered</div>
              <div className="text-sm text-gray-300">Registered and fully insured specialist</div>
            </Link>
            <a
              href={business.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group animate-subtle-pulse rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:animate-none hover:border-yellow-500/30 hover:bg-white/10 hover:shadow-lg hover:shadow-yellow-500/30"
              style={{ animationDelay: "0.5s" }}
            >
              <Star size={32} className="mx-auto mb-3 fill-yellow-500 text-yellow-500 transition-transform group-hover:scale-110" />
              <div className="mb-2 text-3xl font-bold text-white">Customer Reviews</div>
              <div className="text-sm text-gray-300">Read our reviews on Google</div>
            </a>
            <Link
              href="/contact#location"
              className="group animate-subtle-pulse rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:animate-none hover:border-red-500/30 hover:bg-white/10 hover:shadow-lg hover:shadow-red-500/30"
              style={{ animationDelay: "1s" }}
            >
              <MapPin size={32} className="mx-auto mb-3 text-red-500 transition-transform group-hover:scale-110" />
              <div className="mb-2 text-3xl font-bold text-white">Ardfinnan Workshop</div>
              <div className="text-sm text-gray-300">Serving BMW and MINI owners since 2019</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why M Coding Section */}
      <section className="py-24 bg-gradient-to-b from-black to-zinc-950 relative">
        {/* Top Glow Effect */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-blue-500/5 blur-3xl" />
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
              Why Choose <span className="text-gradient">M Coding</span>
            </h2>
            <p className="mx-auto max-w-2xl text-xl text-gray-400">
              A BMW-registered workshop for servicing, diagnostics and upgrades in Ardfinnan, Co. Tipperary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "BMW Registered",
                description: "Official BMW registration ensures manufacturer-standard quality and expertise for your vehicle",
                color: "blue",
              },
              {
                icon: Code,
                title: "Advanced Coding",
                description: "Unlock hidden features, customize settings, and optimize your BMW or MINI's capabilities",
                color: "purple",
              },
              {
                icon: Gauge,
                title: "Performance Remapping",
                description: "Safe, reliable power gains and efficiency improvements tailored to your driving style",
                color: "red",
              },
              {
                icon: Wrench,
                title: "Premium Servicing",
                description: "Top-grade oils and filters maintaining manufacturer standards and vehicle integrity",
                color: "blue",
              },
              {
                icon: Zap,
                title: "OEM Retrofitting",
                description: "Factory-quality modifications and upgrades using genuine or quality aftermarket parts",
                color: "purple",
              },
              {
                icon: CheckCircle,
                title: "Complete Solution",
                description: "All your BMW and MINI needs met by one trusted, specialized shop",
                color: "red",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className={`inline-flex p-3 bg-${feature.color}-500/10 rounded-lg mb-4`}>
                  <feature.icon className={`text-${feature.color}-500`} size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <Image
              src="/servicing-workshop.jpg"
              alt="BMW on a lift in the M Coding workshop in Ardfinnan"
              width={1568}
              height={980}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full rounded-xl border border-white/10"
            />
            <div>
              <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">Our Ardfinnan Workshop</h2>
              <p className="mb-6 max-w-lg text-lg text-gray-300">
                M Coding has been working with BMW and MINI owners since 2019. Visit our Co. Tipperary workshop by appointment for servicing, diagnostics or an upgrade.
              </p>
              <Link href="/contact#location" className="font-semibold text-blue-300 underline underline-offset-4 hover:text-white">Get directions</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-zinc-950 relative">
        {/* Top Glow Effect */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-purple-500/5 blur-3xl" />
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-gradient">Services</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive BMW and MINI care from routine maintenance to performance optimization
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: "BMW & MINI Servicing",
                description: "Professional servicing using premium oils and high-quality filters, maintaining manufacturer standards and protecting your vehicle's integrity. We perform quality ZF transmission oil changes using genuine ZF service kits - essential preventive maintenance every 80-120 thousand kilometers for optimal longevity and smooth shifting performance.",
                features: ["Premium Oil Changes", "Comprehensive Inspections", "Diagnostic Services"],
                links: [
                  { href: "/services/configure", label: "Configure your BMW or MINI service" },
                  { href: "/products/intake-manifold-cleaning-walnut-blasting", label: "Intake manifold cleaning and walnut blasting" },
                  { href: "/products/zf-dct-transmission-service", label: "ZF and DCT gearbox servicing" },
                ],
              },
              {
                title: "Coding & Software Customisation",
                description: "Advanced coding services to unlock features, customize settings, and optimize your vehicle's software for enhanced functionality.",
                features: ["Feature Activation", "Navigation Enabling", "Custom Configurations"],
                links: [
                  { href: "/products/region-change", label: "BMW and MINI region changes" },
                  { href: "/products/apple-carplay-activation", label: "Native BMW Apple CarPlay activation" },
                  { href: "/products/aa", label: "Android Auto coding for NBT EVO ID6" },
                ],
              },
              {
                title: "Performance Remapping",
                description: "Safe, reliable ECU tuning for optimized power delivery, torque enhancement, and improved fuel efficiency tailored to your needs.",
                features: ["ECU Remapping", "Transmission Remaps", "Torque Optimization", "Efficiency Gains"],
                links: [
                  { href: "/performance", label: "BMW and MINI performance remapping" },
                  { href: "/products/bmw-xhp-transmission-remap", label: "xHP transmission remap" },
                ],
              },
              {
                title: "OEM Modifications & Retrofitting",
                description: "Factory-quality upgrades and retrofits using genuine or OEM-equivalent parts for seamless integration with your vehicle.",
                features: ["OEM Upgrades", "System Integration"],
                links: [
                  { href: "/products/bmw-genuine-reversing-camera", label: "Genuine BMW reversing camera" },
                  { href: "/products/bmw-advanced-car-eye-dashcam", label: "BMW Advanced Car Eye dashcam" },
                ],
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all"
              >
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-gray-300">
                      <CheckCircle className="text-blue-500 flex-shrink-0" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  {service.links.map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      className="inline-flex min-h-11 w-full items-center rounded-lg border border-purple-400/40 bg-gradient-to-r from-blue-600/25 via-purple-600/25 to-red-600/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-purple-300 hover:from-blue-600/50 hover:via-purple-600/50 hover:to-red-600/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 sm:w-auto"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-12 flex flex-col items-start gap-6 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-950/40 via-purple-950/30 to-red-950/30 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="mb-3 text-2xl font-bold text-white">BMW &amp; MINI Region Change Specialists in Munster</h3>
              <p className="max-w-2xl text-gray-300">
                We update compatible iDrive systems with the latest European maps available for your BMW or MINI, tune the radio for local stations, remove unnecessary disclaimers and warning tones where supported, and set up the correct daytime running light (DRL) options for Ireland.
              </p>
            </div>
            <Link href="/products/region-change" className="shrink-0 rounded-lg bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 px-5 py-3 font-semibold text-white transition-opacity hover:opacity-90">
              View region change options
            </Link>
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 text-white text-lg font-semibold rounded-lg hover:opacity-90 transition-all shadow-xl shadow-blue-500/30"
            >
              <span>View All Services</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-zinc-950 to-black relative overflow-hidden">
        {/* Top Glow Effect */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent z-10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-blue-500/5 blur-3xl z-10" />
        <div className="absolute inset-0 m-gradient-subtle" />
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Book Your BMW or MINI In
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Tell us what you drive and what work you’d like done.
          </p>
          <Link
            href="/contact#enquiry"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 text-white text-lg font-semibold rounded-lg hover:opacity-90 transition-all shadow-xl shadow-blue-500/30"
          >
            <span>Book Your Service</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
