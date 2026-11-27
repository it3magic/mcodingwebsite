import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import NotificationBannerInline from "@/components/notification-banner-inline";
import { business } from "@/lib/business";
import ContactForm from "./contact-form";

const title = "Contact & Book a BMW or MINI Service in Tipperary";
const description = "Book BMW and MINI servicing, coding, remapping or retrofits with M Coding in Ardfinnan, Co. Tipperary. Find our opening hours, directions and contact details.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
};

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const formOptions = {
    packageName: first(params.package),
    configuredService: first(params.service),
    details: first(params.details),
    registration: first(params.registration),
  };

  return (
    <div className="pt-20">
      <section className="border-b border-white/10 bg-gradient-to-b from-zinc-900 to-zinc-950 py-12 md:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white md:text-6xl">Book Your BMW or MINI Service</h1>
          <p className="max-w-2xl text-lg text-gray-300">
            Visit us by appointment in {business.locality}, {business.county}. Call or send us your vehicle details to book servicing, coding or a retrofit.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section id="enquiry" className="relative scroll-mt-20 bg-zinc-950 py-12 md:py-16">
        {/* Top Glow Effect */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-blue-500/5 blur-3xl" />

        {/* Notification Banner - Positioned above form */}
        <div className="relative z-10 mb-8">
          <NotificationBannerInline />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  Contact <span className="text-gradient">Information</span>
                </h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <MapPin className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Location</h3>
                    <a href="#location" className="text-gray-300 underline underline-offset-4 hover:text-white">
                      {business.locality}, {business.county} {business.eircode}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-purple-500/10 rounded-lg">
                    <Phone className="text-purple-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Phone & WhatsApp</h3>
                    <a href={`tel:${business.phone}`} className="text-gray-300 underline underline-offset-4 hover:text-white">{business.displayPhone}</a>
                    <a href={business.whatsappUrl} className="ml-3 text-green-400 underline underline-offset-4 hover:text-green-300">WhatsApp</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <Mail className="text-red-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <a href={`mailto:${business.email}`} className="break-all text-gray-300 underline underline-offset-4 hover:text-white">{business.email}</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-green-500/10 rounded-lg">
                    <Clock className="text-green-500" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-3">Opening Hours</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Monday - Friday</span>
                        <span className="text-white font-semibold">{business.weekdayHours.opens}–{business.weekdayHours.closes}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Saturday</span>
                        <span className="text-blue-400 font-semibold">By Appointment</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Sunday</span>
                        <span className="text-blue-400 font-semibold">Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-6">
                <h3 className="text-white font-semibold mb-3">Why Choose M Coding?</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• BMW-Registered Specialist</li>
                  <li>• Complete BMW & MINI Solution</li>
                  <li>• Premium Quality Service</li>
                  <li>• Advanced Coding & Remapping</li>
                  <li>• OEM Retrofitting Experts</li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
                <ContactForm key={JSON.stringify(formOptions)} {...formOptions} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section id="location" className="py-24 bg-black relative scroll-mt-20">
        {/* Top Glow Effect */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-purple-500/5 blur-3xl" />
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Find <span className="text-gradient">Our Location</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Located in Ardfinnan, Co. Tipperary - Easily accessible with ample parking
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map */}
            <div className="lg:col-span-2">
              <div className="bg-zinc-900/50 border border-white/10 rounded-xl overflow-hidden h-[500px]">
                <iframe
                  src={business.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="M Coding Location Map"
                />
              </div>
            </div>

            {/* Location Info Card */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Location Details</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 mb-1">Address</h4>
                    <p className="text-white">{business.locality}</p>
                    <p className="text-white">{business.county}</p>
                    <p className="text-white">{business.eircode}</p>
                    <p className="text-white">Ireland</p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Parking</h4>
                    <p className="text-white text-sm">Free on-site parking available</p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Directions</h4>
                    <p className="text-white text-sm mb-3">Easily accessible from Clonmel and Cahir</p>
                    <a
                      href={business.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-all"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-red-600/10 border border-blue-500/20 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">By Appointment Only</h3>
                <p className="text-sm text-gray-300">
                  To ensure we provide the best service, we operate by appointment.
                  Please contact us to schedule your visit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
