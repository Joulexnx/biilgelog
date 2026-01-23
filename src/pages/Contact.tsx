import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';
import { photographerInfo } from '@/data/photographer';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';

/**
 * Social/Contact page
 * - Left: Social links (cards)
 * - Right: Direct contact info
 */
export default function Contact() {
  const social = photographerInfo.socialLinks;

  return (
    <>
      <SEOHead
        title="Sosyal Medya"
        description={`${photographerInfo.name} sosyal medya hesapları ve iletişim bilgileri. ${photographerInfo.availability}`}
      />

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-24 md:py-32 px-6 lg:px-8 border-b border-border">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0.8, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-4">
                Sosyal Medya
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide">
                Yeni videolar ve keşifler için takipte kal ✨
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 md:py-24 px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
              {/* Social Links */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0.8, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="space-y-3">
                  <h2 className="text-3xl md:text-4xl font-light tracking-wide">
                    Hesaplarım
                  </h2>
                  <p className="text-muted-foreground font-light">
                    Ankara’dan başlayan keşifler, rota önerileri ve vlog içerikleri burada. {photographerInfo.availability}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Instagram */}
                  {social?.instagram && (
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-border rounded-sm p-5 hover:bg-accent transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-sm font-light tracking-wide text-muted-foreground">Instagram</p>
                          <p className="text-lg font-light">Günlük paylaşımlar & reels</p>
                        </div>
                        <div className="p-3 rounded-sm bg-background/40 border border-border">
                          <Instagram className="size-5 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="mt-4 text-sm text-muted-foreground font-light">
                        Profilime git →
                      </div>
                    </a>
                  )}

                  {/* TikTok */}
                  {social?.tiktok && (
                    <a
                      href={social.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-border rounded-sm p-5 hover:bg-accent transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-sm font-light tracking-wide text-muted-foreground">TikTok</p>
                          <p className="text-lg font-light">Kısa vloglar & trend içerikler</p>
                        </div>
                        <div className="p-3 rounded-sm bg-background/40 border border-border">
                          <svg className="size-5 text-muted-foreground" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M21 8.5c-1.9 0-3.7-.6-5.2-1.8v8.6c0 3.2-2.6 5.7-5.8 5.7S4.2 18.5 4.2 15.3c0-3.2 2.6-5.7 5.8-5.7.4 0 .8 0 1.2.1v3.1c-.4-.2-.8-.3-1.2-.3-1.4 0-2.6 1.2-2.6 2.7S8.6 18 10 18s2.6-1.2 2.6-2.7V3h3.2c.3 2.5 2.3 4.5 4.9 4.8v.7Z" />
                          </svg>
                        </div>
                      </div>
                      <div className="mt-4 text-sm text-muted-foreground font-light">
                        Profilime git →
                      </div>
                    </a>
                  )}

                  {/* YouTube */}
                  {social?.youtube && (
                    <a
                      href={social.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-border rounded-sm p-5 hover:bg-accent transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-sm font-light tracking-wide text-muted-foreground">YouTube</p>
                          <p className="text-lg font-light">Uzun vloglar & gezi serileri</p>
                        </div>
                        <div className="p-3 rounded-sm bg-background/40 border border-border">
                          <svg className="size-5 text-muted-foreground" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.5 12 4.5 12 4.5s-5.7 0-7.5.6A3 3 0 0 0 2.4 7.2 31.6 31.6 0 0 0 2 12a31.6 31.6 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.6 7.5.6 7.5.6s5.7 0 7.5-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 22 12a31.6 31.6 0 0 0-.4-4.8ZM10.2 15.3V8.7L15.9 12l-5.7 3.3Z" />
                          </svg>
                        </div>
                      </div>
                      <div className="mt-4 text-sm text-muted-foreground font-light">
                        Kanala git →
                      </div>
                    </a>
                  )}
                </div>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0.8, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div className="space-y-3">
                  <h2 className="text-3xl md:text-4xl font-light tracking-wide">
                    İletişim
                  </h2>
                  <p className="text-muted-foreground font-light">
                    İş birliği / mekan tanıtımı için DM veya mail atabilirsin.
                  </p>
                </div>

                <Separator />

                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-sm bg-accent">
                      <Mail className="size-5 text-muted-foreground" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-light tracking-wide text-muted-foreground">Email</p>
                      <a
                        href={`mailto:${photographerInfo.email}`}
                        className="text-base md:text-lg font-light hover:text-muted-foreground transition-colors"
                      >
                        {photographerInfo.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone (only if exists) */}
                  {photographerInfo.phone && photographerInfo.phone.trim().length > 0 && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-sm bg-accent">
                        <Phone className="size-5 text-muted-foreground" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-light tracking-wide text-muted-foreground">Phone</p>
                        <a
                          href={`tel:${photographerInfo.phone}`}
                          className="text-base md:text-lg font-light hover:text-muted-foreground transition-colors"
                        >
                          {photographerInfo.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-sm bg-accent">
                      <MapPin className="size-5 text-muted-foreground" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-light tracking-wide text-muted-foreground">Location</p>
                      <p className="text-base md:text-lg font-light">{photographerInfo.location}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <div className="h-16" />
      </div>
    </>
  );
}
