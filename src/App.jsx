import { useState } from "react";

export default function AmbientNovaWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const shopify = {
    storeUrl: "https://ambientnova.com",
    instagramUrl: "https://instagram.com/ambientnova",
    contactUrl: "https://ambientnova.com",
  };

  const featuredCrystals = [
    {
      name: "Golden Healer Tower",
      vibe: "Warmth • light • clarity",
      price: "From $34",
      description:
        "A luminous statement piece chosen for soft interiors, meaningful gifting, and everyday calm.",
      image:
        "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=80",
      shopifyUrl: shopify.storeUrl,
    },
    {
      name: "Bahia Amethyst Tower",
      vibe: "Depth • calm • beauty",
      price: "From $42",
      description:
        "Rich violet tones and natural crystal texture that add elegance, stillness, and presence to a space.",
      image:
        "https://images.unsplash.com/photo-1603297631958-4f7e74f5c8f2?auto=format&fit=crop&w=1200&q=80",
      shopifyUrl: shopify.storeUrl,
    },
    {
      name: "Rose Rhodonite Sphere",
      vibe: "Softness • balance • warmth",
      price: "From $39",
      description:
        "Polished and sculptural, with dreamy natural colour chosen to bring softness and visual calm.",
      image:
        "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=1200&q=80",
      shopifyUrl: shopify.storeUrl,
    },
  ];

  const giftIdeas = [
    {
      name: "Mini Rose Quartz",
      price: "From $8",
      description:
        "A smaller soft-toned piece that makes an easy, thoughtful little gift.",
      image:
        "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
      shopifyUrl: shopify.storeUrl,
    },
    {
      name: "Pocket Amethyst",
      price: "From $10",
      description:
        "A simple, beautiful crystal option for gifting without needing a bigger spend.",
      image:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
      shopifyUrl: shopify.storeUrl,
    },
    {
      name: "Mini Citrine Point",
      price: "From $9",
      description:
        "Bright, cheerful, and perfect as a starter piece, little present, or add-on.",
      image:
        "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=80",
      shopifyUrl: shopify.storeUrl,
    },
  ];

  const realms = [
    {
      title: "Crimsonvale",
      description:
        "Deep, dramatic energy with rich crimson tones, celestial fire, and a sense of bold presence.",
      image: "/realms/crimsonvale.jpg",
      overlay: "from-[#12040A]/90 via-[#3A0718]/65 to-[#A30024]/30",
      glow: "shadow-[0_0_45px_rgba(190,0,50,0.22)]",
      accent: "text-[#FF9AAE]",
    },
    {
      title: "Dreamlight",
      description:
        "Soft moonlit stillness with airy light, blush clouds, and a dreamy sense of calm and wonder.",
      image: "/realms/dreamlight.jpg",
      overlay: "from-[#0D1320]/82 via-[#6A85B8]/38 to-[#F3C9D2]/22",
      glow: "shadow-[0_0_45px_rgba(180,205,255,0.22)]",
      accent: "text-[#DDE8FF]",
    },
    {
      title: "Fayreach",
      description:
        "Enchanted woodland energy filled with luminous greens, glowing air, and a quiet magical pull.",
      image: "/realms/fayreach.jpg",
      overlay: "from-[#07100E]/88 via-[#0E4A44]/52 to-[#89C76A]/22",
      glow: "shadow-[0_0_45px_rgba(84,214,152,0.20)]",
      accent: "text-[#CFF9CC]",
    },
  ];

  const trustPoints = [
    "Thoughtfully curated pieces",
    "Perfect for gifting",
    "Soft luxury presentation",
    "Calm shopping experience",
  ];

  const values = [
    {
      title: "Curated with intention",
      text: "Each piece is chosen for beauty, quality, colour, and the feeling it brings into a room.",
    },
    {
      title: "Soft luxury feel",
      text: "Ambient Nova is designed to feel warm, polished, and personal rather than crowded or overly salesy.",
    },
    {
      title: "Made for gifting and styling",
      text: "These are pieces people buy for themselves, for loved ones, and for beautiful spaces that need presence.",
    },
  ];

  const faqItems = [
    {
      question: "Do you ship internationally?",
      answer:
        "Shipping details can be added once Shopify is fully set up. For now, the site is designed to introduce the brand and guide visitors into the store.",
    },
    {
      question: "Are the crystals one of a kind?",
      answer:
        "Many crystal pieces naturally vary in tone, pattern, and shape, which makes each one feel personal, natural, and unique.",
    },
    {
      question: "Can I buy directly from the website?",
      answer:
        "Once the Shopify side is fully ready, visitors will be able to browse and check out there while this site acts as the branded storefront.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F7F2E8]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(230,211,163,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(245,230,200,0.10),transparent_26%)]" />

      <div className="relative z-40 border-b border-white/10 bg-[#161318] px-6 py-3 text-center text-xs uppercase tracking-[0.3em] text-[#E6D3A3] sm:text-sm">
        Website launching soon • curated crystals • soft luxury styling
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0D]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[#E6D3A3]/80">
              Ambient Nova
            </p>
            <h1 className="text-lg font-semibold text-[#F7F2E8]">
              Crystal Boutique
            </h1>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-[#C8C2B6] md:flex">
            <a href="#shop" className="transition hover:text-white">
              Shop
            </a>
            <a href="#gift-ideas" className="transition hover:text-white">
              Gift ideas
            </a>
            <a href="#realms" className="transition hover:text-white">
              Realms
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={shopify.storeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-[#E6D3A3]/20 bg-[#E6D3A3]/10 px-5 py-3 text-sm font-semibold text-[#F7F2E8] transition hover:bg-[#E6D3A3]/20 md:inline-flex"
            >
              Visit store
            </a>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-white md:hidden"
            >
              Menu
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#0F0F12] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-4 text-sm text-[#D8D3CA]">
              <a href="#shop" onClick={() => setMobileMenuOpen(false)}>
                Shop
              </a>
              <a href="#gift-ideas" onClick={() => setMobileMenuOpen(false)}>
                Gift ideas
              </a>
              <a href="#realms" onClick={() => setMobileMenuOpen(false)}>
                Realms
              </a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>
                About
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </a>
              <a
                href={shopify.storeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
              >
                Visit store
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="relative overflow-hidden">
        <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="mb-6 inline-flex rounded-full border border-[#E6D3A3]/15 bg-[#E6D3A3]/8 px-4 py-2 text-xs uppercase tracking-[0.35em] text-[#E6D3A3]">
              Curated crystals • soft luxury • calm spaces
            </p>

            <h2 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Crystals chosen for their beauty, energy, and the way they transform a space.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#B8B8C0]">
              Ambient Nova brings together hand-selected crystals designed to feel beautiful,
              calming, and deeply personal — from sculptural statement pieces to realm-inspired finds.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={shopify.storeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#F5E6C8] px-7 py-4 text-sm font-semibold text-[#0B0B0D] transition hover:scale-[1.02]"
              >
                Explore Ambient Nova
              </a>
              <a
                href={shopify.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold transition hover:bg-white/10"
              >
                View Instagram
              </a>
            </div>

            <div className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {trustPoints.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.75rem] border border-white/10 bg-[#1A1A1F]/80 p-5 text-base text-[#D8D3CA] shadow-xl shadow-black/20"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:pl-8">
            <div className="absolute -left-8 top-10 hidden h-40 w-40 rounded-full bg-[#E6D3A3]/10 blur-3xl lg:block" />
            <div className="absolute -bottom-8 right-10 hidden h-40 w-40 rounded-full bg-[#F5E6C8]/10 blur-3xl lg:block" />

            <div className="grid gap-5 sm:grid-cols-[1.1fr_0.9fr]">
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1A1F] shadow-2xl shadow-black/30 sm:translate-y-10">
                <img
                  src="https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=1200&q=80"
                  alt="Crystal styling display"
                  className="h-[420px] w-full object-cover"
                />
              </div>

              <div className="space-y-5">
                <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#1A1A1F] shadow-2xl shadow-black/30">
                  <img
                    src="https://images.unsplash.com/photo-1603297631958-4f7e74f5c8f2?auto=format&fit=crop&w=1200&q=80"
                    alt="Crystal detail"
                    className="h-48 w-full object-cover"
                  />
                </div>

                <div className="rounded-[2rem] border border-white/10 bg-[#1A1A1F] p-8 shadow-2xl shadow-black/30">
                  <p className="text-xs uppercase tracking-[0.35em] text-[#E6D3A3]/80">
                    Signature style
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold leading-tight">
                    Soft, aesthetic, and quietly luxurious
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#B8B8C0]">
                    Designed to feel curated rather than crowded — a boutique crystal brand with warmth,
                    polish, and calm built into every section.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-white/10 bg-[#141418] p-8 shadow-2xl shadow-black/20"
              >
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-[#B8B8C0]">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="shop" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#E6D3A3]/75">
                Featured pieces
              </p>
              <h3 className="mt-3 text-4xl font-semibold">A few current favourites</h3>
            </div>

            <a
              href={shopify.storeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm text-[#D8D3CA] transition hover:bg-white/10"
            >
              Visit full store
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredCrystals.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#141418] shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-[#1A1A1F]"
              >
                <img src={item.image} alt={item.name} className="h-80 w-full object-cover" />

                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-2xl font-semibold">{item.name}</h4>
                      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#E6D3A3]/70">
                        {item.vibe}
                      </p>
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium">
                      {item.price}
                    </span>
                  </div>

                  <p className="mt-5 text-base leading-7 text-[#B8B8C0]">{item.description}</p>

                  <div className="mt-6 flex gap-3">
                    <a
                      href={item.shopifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 rounded-full bg-[#F5E6C8] px-5 py-3 text-center text-sm font-semibold text-[#0B0B0D] transition hover:scale-[1.01]"
                    >
                      Shop on Ambient Nova
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="gift-ideas" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#E6D3A3]/75">
                Gift ideas
              </p>
              <h3 className="mt-3 text-4xl font-semibold">Smaller pieces, easier gifting</h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#B8B8C0]">
                A collection of smaller, lower-priced crystals that make thoughtful gifts,
                little add-ons, or easy first pieces.
              </p>
            </div>

            <a
              href={shopify.storeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm text-[#D8D3CA] transition hover:bg-white/10"
            >
              Explore gifts
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {giftIdeas.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#141418] shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-[#1A1A1F]"
              >
                <img src={item.image} alt={item.name} className="h-64 w-full object-cover" />

                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-2xl font-semibold">{item.name}</h4>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium">
                      {item.price}
                    </span>
                  </div>

                  <p className="mt-5 text-base leading-7 text-[#B8B8C0]">{item.description}</p>

                  <div className="mt-6 flex gap-3">
                    <a
                      href={item.shopifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 rounded-full bg-[#F5E6C8] px-5 py-3 text-center text-sm font-semibold text-[#0B0B0D] transition hover:scale-[1.01]"
                    >
                      View gift ideas
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="realms" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-[#E6D3A3]/75">
              Explore the Realms
            </p>
            <h3 className="mt-3 text-4xl font-semibold leading-tight">
              Three distinct realms, each with its own mood, energy, and presence
            </h3>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {realms.map((realm) => (
              <a
                key={realm.title}
                href={shopify.storeUrl}
                target="_blank"
                rel="noreferrer"
                className={`group relative overflow-hidden rounded-[2rem] border border-white/10 min-h-[380px] ${realm.glow} transition duration-300 hover:-translate-y-1`}
                style={{
                  backgroundImage: `url(${realm.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-b ${realm.overlay}`} />
                <div className="absolute inset-0 bg-black/15 transition duration-300 group-hover:bg-black/5" />

                <div className="relative z-10 flex h-full flex-col justify-end p-8">
                  <div className="mb-5 h-12 w-12 rounded-2xl border border-white/15 bg-white/8 backdrop-blur-sm" />
                  <p className={`text-sm uppercase tracking-[0.28em] ${realm.accent}`}>
                    Realm
                  </p>
                  <h4 className="mt-3 text-3xl font-semibold text-white">
                    {realm.title}
                  </h4>
                  <p className="mt-4 max-w-sm text-base leading-7 text-white/85">
                    {realm.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-7xl gap-6 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[2rem] border border-white/10 bg-[#141418] p-8 shadow-2xl shadow-black/20 lg:p-10">
            <p className="text-sm uppercase tracking-[0.35em] text-[#E6D3A3]/75">
              About Ambient Nova
            </p>
            <h3 className="mt-4 text-4xl font-semibold leading-tight">
              A crystal brand built around beauty, calm, and connection
            </h3>
            <p className="mt-6 text-base leading-8 text-[#B8B8C0]">
              Ambient Nova is for people who want crystals to feel as beautiful as they are meaningful.
              Each piece is chosen with an eye for colour, form, polish, and the quiet atmosphere it
              brings into a room.
            </p>
            <p className="mt-4 text-base leading-8 text-[#B8B8C0]">
              The brand balances softness and luxury — warm tones, aesthetic presentation, and a more
              personal feeling than a standard store template.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#141418] p-8 shadow-2xl shadow-black/20 lg:p-10">
            <p className="text-sm uppercase tracking-[0.35em] text-[#E6D3A3]/75">
              Why people buy
            </p>
            <ul className="mt-6 space-y-4 text-base text-[#D8D3CA]">
              <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
                Boutique home styling pieces
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
                Meaningful gifts with a premium feel
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
                Curated crystals with warmth and softness
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
                A calm, aesthetic browsing experience
              </li>
            </ul>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-[#E6D3A3]/75">
              Frequently asked questions
            </p>
            <h3 className="mt-3 text-4xl font-semibold leading-tight">
              Helpful details for first-time visitors
            </h3>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {faqItems.map((item) => (
              <div
                key={item.question}
                className="rounded-[2rem] border border-white/10 bg-[#141418] p-8 shadow-2xl shadow-black/20"
              >
                <h4 className="text-2xl font-semibold leading-tight">{item.question}</h4>
                <p className="mt-4 text-base leading-7 text-[#B8B8C0]">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#2A241B] via-[#1A1A1F] to-[#2D2820] p-8 shadow-2xl shadow-black/20 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-[#E6D3A3]/75">
                Stay connected
              </p>
              <h3 className="mt-3 text-4xl font-semibold leading-tight">
                Discover new finds, story sales, and handpicked crystal drops
              </h3>
              <p className="mt-4 text-base leading-7 text-[#C8C2B6]">
                Keep this section for launch so visitors have a clear next step before the full Shopify build is finished.
              </p>
            </div>

            <div className="mt-8 flex w-full max-w-md flex-col gap-3 lg:mt-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="rounded-full border border-white/10 bg-black/20 px-5 py-4 text-sm text-white placeholder:text-white/35 outline-none"
              />
              <a
                href={shopify.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#F5E6C8] px-5 py-4 text-center text-sm font-semibold text-[#0B0B0D] transition hover:scale-[1.01]"
              >
                Follow on Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.4em] text-[#E6D3A3]/80">
              Ambient Nova
            </p>
            <h4 className="mt-4 text-3xl font-semibold">
              Crystals with softness, warmth, and presence.
            </h4>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#B8B8C0]">
              A curated crystal brand focused on beauty, atmosphere, and creating spaces that feel calm,
              elevated, and personal.
            </p>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-white">Explore</h5>
            <div className="mt-4 space-y-3 text-sm text-[#B8B8C0]">
              <a
                href={shopify.storeUrl}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-white"
              >
                Store
              </a>
              <a
                href={shopify.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-white"
              >
                Instagram
              </a>
              <a href="#faq" className="block hover:text-white">
                FAQ
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-white">Contact</h5>
            <div className="mt-4 space-y-3 text-sm text-[#B8B8C0]">
              <a
                href={shopify.contactUrl}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-white"
              >
                ambientnova.com
              </a>
              <a
                href={shopify.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-white"
              >
                @ambientnova
              </a>
              <p>Based in Denmark</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}