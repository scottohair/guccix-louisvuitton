import Link from 'next/link'
import { ArrowRight, Crown, Diamond, Gem, Briefcase, Plane, Gift } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import ImpactCounter from '@/components/ImpactCounter'
import { getFeaturedProducts, COLLECTIONS } from '@/lib/products'

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(4)

  return (
    <>
      {/* Hero Section - Luxury Fashion House Style */}
      <section className="relative min-h-screen flex items-center bg-lv-cream">
        <div className="absolute inset-0 opacity-5">
          {/* LV-style monogram pattern */}
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              #4A3728 0,
              #4A3728 2px,
              transparent 2px,
              transparent 40px
            ),
            repeating-linear-gradient(
              -45deg,
              #4A3728 0,
              #4A3728 2px,
              transparent 2px,
              transparent 40px
            )`
          }} />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              {/* House Crests */}
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-body italic text-lv-brown">GG</span>
                  <Crown className="w-5 h-5 text-lv-gold" />
                </div>
                <span className="text-lv-gold text-3xl">×</span>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-body italic text-lv-brown">LV</span>
                  <Diamond className="w-5 h-5 text-lv-gold" />
                </div>
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-bold text-lv-brown mb-4 tracking-wide">
                GUCCI × LOUIS VUITTON
              </h1>
              <h2 className="text-2xl md:text-3xl font-body italic text-lv-gold mb-8">
                Two Houses. One Vision.
              </h2>

              <p className="text-xl text-lv-brown/70 mb-10 leading-relaxed max-w-xl font-body">
                The unprecedented collaboration between Florence and Paris.
                Italian artisanship meets French sophistication.
                Luxury reimagined for the discerning collector.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products" className="bg-lv-brown text-lv-cream px-10 py-4 text-sm uppercase tracking-[0.2em] font-display hover:bg-lv-black transition-colors inline-flex items-center justify-center gap-3">
                  Explore Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/account/signup" className="bg-transparent text-lv-brown px-10 py-4 text-sm uppercase tracking-[0.2em] font-display border-2 border-lv-brown hover:bg-lv-brown hover:text-lv-cream transition-colors inline-flex items-center justify-center">
                  Private Access
                </Link>
              </div>
            </div>

            {/* Visual Element */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-lv-brown to-lv-tan p-1">
                <div className="w-full h-full bg-lv-cream flex items-center justify-center">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-4 mb-4">
                      <span className="text-6xl font-body italic text-lv-brown">GG</span>
                      <Gem className="w-8 h-8 text-lv-gold" />
                      <span className="text-6xl font-body italic text-lv-brown">LV</span>
                    </div>
                    <p className="text-lv-brown/60 font-body italic text-sm">Est. MMXXIV</p>
                  </div>
                </div>
              </div>
              {/* Decorative corners */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-lv-gold" />
              <div className="absolute -top-4 -right-4 w-8 h-8 border-t-4 border-r-4 border-lv-gold" />
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-4 border-l-4 border-lv-gold" />
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-lv-gold" />
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Banner */}
      <section className="bg-lv-brown py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-lv-cream text-sm font-display uppercase tracking-[0.3em]">
            <span>Florence 1921</span>
            <span className="text-lv-gold">•</span>
            <span>Paris 1854</span>
            <span className="text-lv-gold">•</span>
            <span>United 2024</span>
          </div>
        </div>
      </section>

      {/* Collection Highlights - Luxury Editorial Style */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lv-gold font-body italic text-lg mb-2">The Collection</p>
            <h2 className="text-4xl font-display font-bold text-lv-brown uppercase tracking-wider mb-4">
              Maison Exclusives
            </h2>
            <p className="text-lv-brown/60 font-body max-w-2xl mx-auto">
              Each piece is a testament to the unparalleled craftsmanship of two legendary houses,
              blending the GG monogram with the iconic LV pattern.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Briefcase, title: 'Leather Goods', desc: 'Heritage trunks and bags', pieces: '47 pieces' },
              { icon: Crown, title: 'Ready-to-Wear', desc: 'Seasonal haute couture', pieces: '86 pieces' },
              { icon: Diamond, title: 'Fine Jewelry', desc: 'Precious collaborations', pieces: '23 pieces' },
            ].map((item, i) => (
              <Link key={i} href="/products" className="group relative overflow-hidden">
                <div className="aspect-[3/4] bg-lv-cream p-8 flex flex-col items-center justify-center text-center border border-lv-tan group-hover:border-lv-gold transition-colors">
                  <item.icon className="w-16 h-16 text-lv-gold mb-6" />
                  <h3 className="text-2xl font-display font-bold text-lv-brown uppercase tracking-wide mb-2">
                    {item.title}
                  </h3>
                  <p className="text-lv-brown/60 font-body italic mb-4">{item.desc}</p>
                  <span className="text-sm font-display text-lv-gold uppercase tracking-widest">{item.pieces}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-lv-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Section - Atelier Style */}
      <section className="py-24 bg-lv-brown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lv-gold font-body italic text-lg mb-2">L&apos;Atelier B2B</p>
            <h2 className="text-4xl font-display font-bold text-lv-cream uppercase tracking-wider mb-4">
              Private Client Services
            </h2>
            <p className="text-lv-cream/60 font-body max-w-2xl mx-auto">
              Exclusive access for selected partners, retailers, and distinguished clients.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Crown, title: 'Maison Partners', desc: 'Department stores & boutiques', terms: '40% wholesale' },
              { icon: Gift, title: 'Bespoke Gifting', desc: 'Corporate & VIP programs', terms: 'White glove service' },
              { icon: Plane, title: 'Global Concierge', desc: 'Worldwide delivery', terms: 'Same-day available' },
              { icon: Diamond, title: 'Ambassador Circle', desc: 'Influencer partnerships', terms: '25% commission' },
            ].map((item, i) => (
              <div key={i} className="bg-lv-cream/5 p-8 text-center border border-lv-tan/20 hover:border-lv-gold transition-colors">
                <item.icon className="w-10 h-10 text-lv-gold mx-auto mb-4" />
                <h3 className="text-lg font-display font-bold text-lv-cream uppercase mb-2">{item.title}</h3>
                <p className="text-lv-cream/60 font-body text-sm mb-3">{item.desc}</p>
                <span className="text-lv-gold font-body italic text-sm">{item.terms}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/account/signup" className="bg-lv-cream text-lv-brown px-12 py-4 text-sm uppercase tracking-[0.2em] font-display hover:bg-lv-gold hover:text-lv-brown transition-colors inline-flex items-center gap-3">
              Request Private Access
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-lv-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lv-gold font-body italic text-lg mb-2">Sélection</p>
            <h2 className="text-4xl font-display font-bold text-lv-brown uppercase tracking-wider mb-4">
              Featured Pieces
            </h2>
            <p className="text-lv-brown/60 font-body">
              Handpicked from the Gucci × Louis Vuitton collection
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="text-lv-brown font-display text-sm uppercase tracking-[0.2em] hover:text-lv-gold transition-colors inline-flex items-center gap-2 border-b border-lv-brown pb-1">
              View Full Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Counter */}
      <ImpactCounter variant="hero" />

      {/* Collections */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lv-gold font-body italic text-lg mb-2">Les Collections</p>
            <h2 className="text-4xl font-display font-bold text-lv-brown uppercase tracking-wider mb-4">
              Shop by House
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(COLLECTIONS).slice(0, 4).map(([key, collection]) => (
              <Link
                key={key}
                href={`/products?collection=${key}`}
                className="group relative aspect-video overflow-hidden bg-lv-cream border border-lv-tan hover:border-lv-gold transition-colors"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-lv-brown/90 via-lv-brown/30 to-transparent z-10" />
                <div className="w-full h-full bg-gradient-to-br from-lv-tan to-lv-cream group-hover:scale-105 transition-transform duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h3 className="text-3xl font-display font-bold text-lv-cream uppercase mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-lv-cream/70 font-body italic mb-4">
                    {collection.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-lv-gold font-display text-sm uppercase tracking-wider">
                    Discover <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mission - Philanthropy Style */}
      <section className="py-24 bg-lv-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Crown className="w-16 h-16 text-lv-gold mx-auto mb-8" />
          <p className="text-lv-gold font-body italic text-lg mb-2">Noblesse Oblige</p>
          <h2 className="text-4xl font-display font-bold text-lv-brown uppercase tracking-wider mb-6">
            Luxury with Purpose
          </h2>
          <p className="text-xl text-lv-brown/70 font-body leading-relaxed mb-12">
            In the tradition of both great houses, 50% of all proceeds fund initiatives
            to provide clothing and dignity to those in need. True luxury lifts everyone.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '847+', label: 'Lives Touched' },
              { num: '$156K', label: 'Donated' },
              { num: '4', label: 'Cities' },
            ].map((stat, i) => (
              <div key={i} className="border border-lv-tan p-6">
                <div className="text-4xl font-display font-bold text-lv-gold mb-2">{stat.num}</div>
                <div className="text-lv-brown/60 font-body italic text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-lv-brown">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-display font-bold text-lv-cream uppercase tracking-wide mb-6">
            Join the Maisons
          </h2>
          <p className="text-xl text-lv-cream/70 font-body italic mb-12">
            Apply for private B2B access to the exclusive Gucci × Louis Vuitton collection.
          </p>
          <Link href="/account/signup" className="bg-lv-gold text-lv-brown px-14 py-5 text-lg uppercase tracking-[0.2em] font-display hover:bg-lv-cream transition-colors inline-flex items-center gap-4">
            Request Access
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
