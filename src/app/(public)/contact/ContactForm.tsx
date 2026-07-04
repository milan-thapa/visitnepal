"use client";

import { useState } from "react";
import { Send, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import MultiStepWizard, { Step } from "@/components/ui/MultiStepWizard";

interface ContactFormProps {
  contactInfo?: {
    email?: string[];
    phone?: string[];
    address?: string;
    officeHours?: {
      [key: string]: string;
    };
  };
}

export default function ContactForm({ contactInfo }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateStep1 = () => {
    return !!(formData.name && formData.email && formData.phone);
  };

  const validateStep2 = () => {
    return !!(formData.inquiryType && formData.subject);
  };

  const validateStep3 = () => {
    return !!formData.message;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          inquiryType: "",
        });
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps: Step[] = [
    {
      id: "personal-info",
      title: "Your Information",
      description: "Tell us about yourself",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="john@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              required
              placeholder="+977 1234567890"
            />
          </div>
        </div>
      ),
      validate: validateStep1,
    },
    {
      id: "inquiry",
      title: "Inquiry Details",
      description: "What can we help you with?",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="inquiryType">Inquiry Type *</Label>
            <select
              id="inquiryType"
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              <option value="">Select inquiry type</option>
              <option value="general">General Inquiry</option>
              <option value="booking">Booking & Reservations</option>
              <option value="partnership">Partnership</option>
              <option value="media">Media & Press</option>
              <option value="feedback">Feedback</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Subject *</Label>
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              required
              placeholder="Brief subject line"
            />
          </div>
        </div>
      ),
      validate: validateStep2,
    },
    {
      id: "message",
      title: "Your Message",
      description: "Write your message",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
              placeholder="Write your detailed message here..."
            />
          </div>
        </div>
      ),
      validate: validateStep3,
    },
  ];

  const defaultEmail = contactInfo?.email || ["info@visitnepal.com", "support@visitnepal.com"];
  const defaultPhone = contactInfo?.phone || ["+977-1-4247041", "+977-1-4247042"];
  const defaultAddress = contactInfo?.address || "Nepal Tourism Board\nPradarshani Marg, Kathmandu\nNepal";
  const defaultOfficeHours = contactInfo?.officeHours || {
    "Sunday - Friday": "9:00 AM - 5:00 PM",
    "Saturday": "Closed"
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-3 sm:mb-4">Contact Us</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={(e) => e.preventDefault()}>
              <MultiStepWizard
                steps={steps}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
                submitButtonText="Send Message"
                submitButtonIcon={<Send className="w-4 h-4 mr-2" />}
              />
            </form>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Contact Information</h3>
                
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-black flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Email</h4>
                      {defaultEmail.map((email, index) => (
                        <p key={index} className="text-gray-600 text-xs sm:text-sm">{email}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-black flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Phone</h4>
                      {defaultPhone.map((phone, index) => (
                        <p key={index} className="text-gray-600 text-xs sm:text-sm">{phone}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-black flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Address</h4>
                      <p className="text-gray-600 text-xs sm:text-sm whitespace-pre-line">
                        {defaultAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Office Hours</h3>
                <div className="space-y-2 text-gray-600 text-xs sm:text-sm">
                  {Object.entries(defaultOfficeHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span>{day}</span>
                      <span>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
