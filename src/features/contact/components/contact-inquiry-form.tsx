'use client';

import React, { useState } from 'react';
import { CONTACT_DETAILS, INQUIRY_TYPES } from '@/data/contact-content';
import { useUIStore } from '@/store';
import {
  User,
  Mail,
  Phone,
  Building,
  Globe, 
  Hash,
  MessageSquare,
  Send,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';

interface ContactInquiryFormProps {
  inquiryType: string;
  onInquiryTypeChange: (val: string) => void;
}

export function ContactInquiryForm({
  inquiryType,
  onInquiryTypeChange,
}: ContactInquiryFormProps) {
  const { showToast } = useUIStore();

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !workEmail.trim() || !message.trim()) {
      showToast('Please fill in Full Name, Work Email, and Your Message.', 'error');
      return;
    }

    const subject = encodeURIComponent(
      `[OEMeasy.com Inquiry] ${inquiryType} - ${company.trim() || fullName.trim()}`
    );

    const bodyLines = [
      `Full Name: ${fullName.trim()}`,
      `Work Email: ${workEmail.trim()}`,
      `Phone Number: ${phone.trim() || 'N/A'}`,
      `Company: ${company.trim() || 'N/A'}`,
      `Country: ${country.trim() || 'N/A'}`,
      `Estimated Quantity: ${quantity.trim() || 'N/A'}`,
      `Inquiry Type: ${inquiryType}`,
      '',
      'Message / Part Numbers (MPNs):',
      message.trim(),
    ];

    const body = encodeURIComponent(bodyLines.join('\n'));
    const cc = CONTACT_DETAILS.ccEmails.join(',');
    const mailtoUrl = `mailto:${CONTACT_DETAILS.primaryEmail}?cc=${encodeURIComponent(
      cc
    )}&subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;

    setSubmitted(true);
    showToast('Inquiry prepared — opening your email client.', 'success');
  };

  return (
    <div
      id="contactInquiryForm"
      className="bg-white rounded-2xl border border-gray-200/90 shadow-sm p-5 sm:p-6"
    >
      <div className="mb-4">
        <h2 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight">
          Send Us Your Inquiry
        </h2>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">
          Fill in the details and your email client will open with a pre-filled
          message sent to our sales, contact &amp; support teams.
        </p>
      </div>

      {submitted && (
        <div className="mb-4 bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-start gap-2.5 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">
              Email draft opened for {CONTACT_DETAILS.primaryEmail}
            </span>
            <span className="text-emerald-700 text-xs">
              If your mail client did not launch automatically, email us directly
              at <strong>{CONTACT_DETAILS.primaryEmail}</strong> or message us on
              WhatsApp at <strong>{CONTACT_DETAILS.whatsappDisplay}</strong>.
            </span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Row 1: Full Name & Work Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="contactFullName"
              className="block text-[11px] font-bold text-slate-800 mb-1"
            >
              Full Name <span className="text-ebayRed">*</span>
            </label>
            <div className="relative">
              <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="contactFullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10 transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contactWorkEmail"
              className="block text-[11px] font-bold text-slate-800 mb-1"
            >
              Work Email <span className="text-ebayRed">*</span>
            </label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="contactWorkEmail"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="john@company.com"
                className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10 transition"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Phone Number & Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="contactPhone"
              className="block text-[11px] font-bold text-slate-800 mb-1"
            >
              Phone Number
            </label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="contactPhone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10 transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contactCompany"
              className="block text-[11px] font-bold text-slate-800 mb-1"
            >
              Company
            </label>
            <div className="relative">
              <Building className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="contactCompany"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your Company Name"
                className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10 transition"
              />
            </div>
          </div>
        </div>

        {/* Row 3: Country & Estimated Quantity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="contactCountry"
              className="block text-[11px] font-bold text-slate-800 mb-1"
            >
              Country
            </label>
            <div className="relative">
              <Globe className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="contactCountry"
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="India / UAE / USA"
                className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10 transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contactQuantity"
              className="block text-[11px] font-bold text-slate-800 mb-1"
            >
              Estimated Quantity
            </label>
            <div className="relative">
              <Hash className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="contactQuantity"
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g., 10x S7-1200 PLCs"
                className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10 transition"
              />
            </div>
          </div>
        </div>

        {/* Row 4: Inquiry Type */}
        <div>
          <label
            htmlFor="contactInquiryType"
            className="block text-[11px] font-bold text-slate-800 mb-1"
          >
            Inquiry Type <span className="text-ebayRed">*</span>
          </label>
          <div className="relative">
            <MessageSquare className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              id="contactInquiryType"
              value={inquiryType}
              onChange={(e) => onInquiryTypeChange(e.target.value)}
              className="w-full appearance-none bg-slate-50 border border-gray-200 rounded-xl pl-9 pr-9 py-2 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10 transition cursor-pointer"
            >
              {INQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Row 5: Your Message */}
        <div>
          <label
            htmlFor="contactMessage"
            className="block text-[11px] font-bold text-slate-800 mb-1"
          >
            Your Message <span className="text-ebayRed">*</span>
          </label>
          <textarea
            id="contactMessage"
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what you need - part numbers (MPN), specs, quantities, timeline..."
            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-xs text-slate-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:border-ebayBlue focus:ring-2 focus:ring-blue-500/10 transition resize-y"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-ebayBlue hover:bg-ebayBlueHover text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
        >
          <span>Submit Inquiry via Email</span>
          <Send className="w-3.5 h-3.5" />
        </button>

        <p className="text-center text-[11px] text-gray-500">
          Your inquiry will be sent to{' '}
          <a
            href={`mailto:${CONTACT_DETAILS.primaryEmail}`}
            className="text-ebayBlue font-semibold hover:underline"
          >
            sales@
          </a>
          ,{' '}
          <a
            href={`mailto:${CONTACT_DETAILS.ccEmails[0]}`}
            className="text-ebayBlue font-semibold hover:underline"
          >
            contact@
          </a>{' '}
          &amp;{' '}
          <a
            href={`mailto:${CONTACT_DETAILS.ccEmails[1]}`}
            className="text-ebayBlue font-semibold hover:underline"
          >
            support@oemeasy.com
          </a>
        </p>
      </form>
    </div>
  );
}
