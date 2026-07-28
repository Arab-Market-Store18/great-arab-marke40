'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

const contactInfo = [
  { icon: Phone, title: 'الهاتف والواتساب', value: '+967 774 279 104', href: 'tel:+967774279104', color: 'text-green-600', bg: 'bg-green-50' },
  { icon: Mail, title: 'البريد الإلكتروني', value: 'support@arabmarket.com', href: 'mailto:support@arabmarket.com', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: MapPin, title: 'الموقع', value: 'الجمهورية اليمنية، صنعاء', href: '#', color: 'text-red-600', bg: 'bg-red-50' },
  { icon: Clock, title: 'ساعات العمل', value: 'السبت – الخميس: 9ص – 9م', href: '#', color: 'text-purple-600', bg: 'bg-purple-50' },
];

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }
    setSending(true);
    // محاكاة الإرسال
    await new Promise(r => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    toast.success('تم إرسال رسالتك بنجاح! سنرد عليك قريباً.');
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary via-primary/90 to-blue-700 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-5">
            <MessageSquare className="h-4 w-4" />
            نحن هنا للمساعدة
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">تواصل معنا</h1>
          <p className="text-lg text-white/80 max-w-xl mx-auto">
            هل لديك سؤال أو اقتراح؟ فريقنا جاهز للإجابة على استفساراتك.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">

          {/* بيانات التواصل */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 mb-6">معلومات التواصل</h2>
            {contactInfo.map(({ icon: Icon, title, value, href, color, bg }) => (
              <a key={title} href={href}
                className="flex items-start gap-4 p-4 rounded-xl border hover:shadow-md transition-all group">
                <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">{title}</p>
                  <p className="font-semibold text-gray-800 group-hover:text-primary transition-colors">{value}</p>
                </div>
              </a>
            ))}

            <Card className="mt-6 border-0 bg-gradient-to-br from-primary/10 to-blue-50">
              <CardContent className="p-5">
                <h3 className="font-bold text-gray-900 mb-2">واتساب سريع</h3>
                <p className="text-sm text-gray-600 mb-4">للدعم الفوري تواصل معنا عبر واتساب</p>
                <a href="https://wa.me/967774279104" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors w-full justify-center">
                  <MessageSquare className="h-4 w-4" />
                  ابدأ المحادثة
                </a>
              </CardContent>
            </Card>
          </div>

          {/* نموذج التواصل */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h2>
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">تم إرسال رسالتك!</h3>
                <p className="text-gray-500 mb-6">سيتواصل معك فريقنا في أقرب وقت ممكن.</p>
                <Button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>
                  إرسال رسالة أخرى
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">الاسم الكامل <span className="text-red-500">*</span></Label>
                    <Input id="name" placeholder="اسمك الكريم" value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="email">البريد الإلكتروني <span className="text-red-500">*</span></Label>
                    <Input id="email" type="email" placeholder="email@example.com" value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="mt-1" dir="ltr" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">الموضوع</Label>
                  <Input id="subject" placeholder="موضوع رسالتك" value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="message">الرسالة <span className="text-red-500">*</span></Label>
                  <Textarea id="message" placeholder="اكتب رسالتك هنا..." rows={6} value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className="mt-1 resize-none" />
                </div>
                <Button type="submit" disabled={sending} className="w-full h-12 text-base">
                  {sending ? (
                    <><span className="animate-spin mr-2">⏳</span>جارٍ الإرسال...</>
                  ) : (
                    <><Send className="h-4 w-4 ml-2" />إرسال الرسالة</>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
