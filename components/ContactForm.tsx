'use client';

import React, { useState } from 'react';
import { User, Mail, MessageSquare, Send, Loader2, CheckCircle2 } from 'lucide-react';
import Toast from './Toast';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ToastState {
  show: boolean;
  message: string;
  type: 'success' | 'error';
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: '',
    type: 'success',
  });

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Full Name is required.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'email':
        if (!value.trim()) return 'Email Address is required.';
        if (!EMAIL_REGEX.test(value.trim().toLowerCase())) {
          return 'Please enter a valid email address.';
        }
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required.';
        if (value.trim().length < 10) return 'Message must be at least 10 characters.';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const errorMsg = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);

    const newErrors: FormErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((err) => err !== '');
    if (hasErrors) {
      showToast('Please correct the errors in the form before submitting.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      setIsSubmitted(true);
      showToast('Form Submitted Successfully', 'success');
      
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
      setTouched({});
    } catch (err) {
      console.error('Submission failed:', err);
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast((prev) => ({ ...prev, show: false }))}
        />
      )}

      <div className="relative overflow-hidden rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent blur-xs" />

        {isSubmitted ? (
          <div className="p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[450px] animate-slide-in">
            <div className="relative mb-6">
              <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse" />
              <div className="relative p-5 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400">
                <CheckCircle2 className="w-16 h-16" />
              </div>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">
              Thank You!
            </h3>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-sm mb-8">
              Your message was processed successfully on the client side. The She Can Foundation team has received your inquiry!
            </p>

            <button
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-3 text-sm font-semibold text-white bg-slate-800 border border-white/10 rounded-2xl hover:bg-slate-700/80 active:scale-[0.98] transition-all cursor-pointer"
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 sm:p-10" noValidate>
            <div className="space-y-6">
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex justify-between items-center">
                  <span>Full Name</span>
                  <span className="text-orange-500">*</span>
                </label>
                
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors">
                    <User className="w-5 h-5" />
                  </div>
                  
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Jane Doe"
                    className={`w-full py-3.5 pl-12 pr-4 bg-slate-950/40 border rounded-2xl text-white placeholder-slate-500 focus:outline-none transition-all duration-350
                      ${
                        errors.name && touched.name
                          ? 'border-rose-500/50 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10'
                          : touched.name && !errors.name && formData.name
                          ? 'border-emerald-500/30 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10'
                          : 'border-white/10 focus:border-orange-500/50 focus:ring-4 focus:ring-orange-500/10'
                      }`}
                  />
                </div>
                
                {errors.name && touched.name && (
                  <p className="text-xs font-medium text-rose-400 mt-1 pl-1 animate-slide-in">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex justify-between items-center">
                  <span>Email Address</span>
                  <span className="text-orange-500">*</span>
                </label>
                
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="jane.doe@example.com"
                    className={`w-full py-3.5 pl-12 pr-4 bg-slate-950/40 border rounded-2xl text-white placeholder-slate-500 focus:outline-none transition-all duration-350
                      ${
                        errors.email && touched.email
                          ? 'border-rose-500/50 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10'
                          : touched.email && !errors.email && formData.email
                          ? 'border-emerald-500/30 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10'
                          : 'border-white/10 focus:border-orange-500/50 focus:ring-4 focus:ring-orange-500/10'
                      }`}
                  />
                </div>
                
                {errors.email && touched.email && (
                  <p className="text-xs font-medium text-rose-400 mt-1 pl-1 animate-slide-in">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex justify-between items-center">
                  <span>Your Message</span>
                  <span className="text-orange-500">*</span>
                </label>
                
                <div className="relative group">
                  <div className="absolute left-4 top-5 text-slate-400 group-focus-within:text-orange-500 transition-colors">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  
                  <textarea
                    id="message"
                    name="message"
                    required
                    disabled={isSubmitting}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={4}
                    placeholder="Write your internship enquiry or message here..."
                    className={`w-full py-3.5 pl-12 pr-4 bg-slate-950/40 border rounded-2xl text-white placeholder-slate-500 focus:outline-none transition-all duration-350 resize-none
                      ${
                        errors.message && touched.message
                          ? 'border-rose-500/50 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10'
                          : touched.message && !errors.message && formData.message
                          ? 'border-emerald-500/30 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10'
                          : 'border-white/10 focus:border-orange-500/50 focus:ring-4 focus:ring-orange-500/10'
                      }`}
                  />
                </div>
                
                {errors.message && touched.message && (
                  <p className="text-xs font-medium text-rose-400 mt-1 pl-1 animate-slide-in">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-white flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 relative overflow-hidden group/btn shadow-[0_8px_30px_rgb(255,82,29,0.35)]
                    ${
                      isSubmitting
                        ? 'bg-orange-600/50 border border-orange-500/30 cursor-not-allowed scale-[0.99]'
                        : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-[0.98]'
                    }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <Send className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5" />
                    </>
                  )}
                </button>
              </div>

            </div>
          </form>
        )}
      </div>
    </div>
  );
}
