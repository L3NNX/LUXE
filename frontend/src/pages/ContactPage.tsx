import { useState } from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-2">Contact Us</h1>
      <p className="text-sm text-[#737373] mb-10">We're here to help. Reach out via any of the channels below.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div>
          <div className="space-y-6 mb-8">
            {[
              { icon: Mail, label: 'Email', value: 'support@LUXE.in', href: 'mailto:support@LUXE.in' },
              { icon: Phone, label: 'Phone', value: '+91 99999 99999', href: 'tel:+919999999999' },
              { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/919999999999' },
            ].map(c => {
              const Icon = c.icon;
              return (
                <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 border border-[#d4d4d4] flex items-center justify-center group-hover:border-black transition-colors">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-[#737373]">{c.label}</p>
                    <p className="text-sm font-medium group-hover:underline">{c.value}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="bg-[#dfdede] p-4">
            <h3 className="font-normal text-sm mb-2">Business Hours</h3>
            <div className="space-y-1 text-xs text-[#737373]">
              <p>Mon – Fri: 10:00 AM – 7:00 PM</p>
              <p>Saturday: 10:00 AM – 5:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          {sent ? (
            <div className="border border-green-500 bg-green-50 p-6 text-center">
              <p className="font-medium text-green-700 mb-1">Message sent!</p>
              <p className="text-sm text-green-600">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                placeholder="Your Name"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
                className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
                className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
              />
              <input
                placeholder="Subject"
                value={form.subject}
                onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                required
                className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
              />
              <textarea
                placeholder="Your message..."
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                required
                rows={5}
                className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black resize-none"
              />
              <button
                type="submit"
                className="w-full bg-black text-white py-3 text-sm font-medium hover:bg-[#737373] transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
