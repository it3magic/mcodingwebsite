"use client";

import { useState } from "react";
import { trackFormSubmission, trackWhatsAppClick } from "@/components/GoogleAnalytics";
import { business } from "@/lib/business";
import { EngineHelpTooltip } from "../services/engine-guide";

const servicePackages: Record<string, string> = {
  interim: "Interim Service (€170)",
  major: "Major Service (€270)",
  premium: "Premium Service (€350)",
  platinum: "Platinum Service (€480)",
};

export default function ContactForm({
  packageName,
  configuredService,
  details,
  registration,
}: {
  packageName: string;
  configuredService: string;
  details: string;
  registration: string;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    registration,
    service: configuredService || servicePackages[packageName] || "",
    message: details ? `I'd like to book the following:\n\n${details}\n\n` : "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Track form submission
    trackFormSubmission('Contact Form');
    trackWhatsAppClick('Contact Form');

    // Build WhatsApp message with form data
    let message = `*New Service Enquiry from Website*\n\n`;
    message += `*Name:* ${formData.name}\n`;
    message += `*Email:* ${formData.email}\n`;

    if (formData.phone) {
      message += `*Phone:* ${formData.phone}\n`;
    }

    if (formData.vehicle) {
      message += `*Vehicle:* ${formData.vehicle}\n`;
    }

    if (formData.registration) {
      message += `*Registration:* ${formData.registration}\n`;
    }

    if (formData.service) {
      message += `*Service Required:* ${formData.service}\n`;
    }

    message += `\n*Message:*\n${formData.message}`;

    const whatsappUrl = `${business.whatsappUrl}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="John Smith"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="+353 XX XXX XXXX"
          />
        </div>

        <div>
          <label htmlFor="vehicle" className="block text-sm font-medium text-gray-300 mb-2">
            Vehicle Model and Year
          </label>
          <input
            type="text"
            id="vehicle"
            name="vehicle"
            value={formData.vehicle}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="e.g., 2017 M4, 2019 520D"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="registration" className="block text-sm font-medium text-gray-300 mb-2">
            Vehicle Registration Number
          </label>
          <input
            type="text"
            id="registration"
            name="registration"
            value={formData.registration}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors uppercase"
            placeholder="e.g., 181-D-12345"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <label htmlFor="service" className="text-sm font-medium text-gray-300">
              Service Required *
            </label>
            <EngineHelpTooltip />
          </div>
          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
          >
            <option value="">Select a service</option>
            {configuredService && (
              <optgroup label="Your Configured Service">
                <option value={configuredService}>{configuredService}</option>
              </optgroup>
            )}
            <optgroup label="Service Packages">
              <option value="Interim Service (€170)">Interim Service (€170)</option>
              <option value="Major Service (€270)">Major Service (€270)</option>
              <option value="Premium Service (€350)">Premium Service (€350)</option>
              <option value="Platinum Service (€480)">Platinum Service (€480)</option>
            </optgroup>
            <optgroup label="Mechanical Services">
              <option value="Intake Manifold Cleaning / Walnut Blasting">Intake Manifold Cleaning / Walnut Blasting</option>
              <option value="Petrol Fuel Injector Cleaning">Petrol Fuel Injector Cleaning</option>
              <option value="ZF / DCT Transmission Service">ZF / DCT Transmission Service</option>
              <option value="BMW F1X Headlight Repair">BMW F1X Headlight Repair</option>
            </optgroup>
            <optgroup label="Coding & Retrofitting">
              <option value="Region Change">Region Change</option>
              <option value="Apple CarPlay Activation">Apple CarPlay Activation</option>
              <option value="BMW Genuine Reversing Camera">BMW Genuine Reversing Camera</option>
              <option value="BMW G3X LCI Taillights">BMW G3X LCI Taillights</option>
              <option value="Speed Limit Info - SLI">Speed Limit Info - SLI</option>
              <option value="Ambient Lighting F10/F11">Ambient Lighting F10/F11</option>
              <option value="Other Coding">Other Coding</option>
            </optgroup>
            <optgroup label="Performance">
              <option value="BMW XHP Transmission Remap">BMW XHP Transmission Remap</option>
              <option value="Performance Remapping">Performance Remapping</option>
            </optgroup>
            <optgroup label="Other">
              <option value="Diagnostics">Diagnostics</option>
              <option value="Other / General Enquiry">Other / General Enquiry</option>
            </optgroup>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
          rows={6}
          className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
          placeholder="Tell us about your requirements..."
        />
      </div>

      <button
        type="submit"
        className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 text-white text-lg font-semibold rounded-lg hover:opacity-90 transition-all shadow-xl shadow-blue-500/30"
      >
        Continue in WhatsApp
      </button>

      <p className="text-sm text-gray-400 text-center">
        WhatsApp opens with your enquiry ready to send.
      </p>
    </form>
  );
}
