import { useState, useEffect } from 'react'
import gmrLogoImg from './assets/gmr_logo.png'

// ─── GMR Logo SVG ────────────────────────────────────────────────────────────
function GmrLogo({ size = 48, light = false }: { size?: number; light?: boolean }) {
  return (
    <img
      src={gmrLogoImg}
      alt="Great Minds Reunited logo"
      width={size}
      height={size}
      style={{
        display: 'block',
        opacity: light ? 0.92 : 1, // optional: subtle treatment for the "light" variant
      }}
    />
  )
}

// export default GmrLogo



// function GmrLogo({ size = 48, light = false }: { size?: number; light?: boolean }) {
//   // const fg = light ? '#FAF8F4' : '#1B4332'
//   const gold = '#e4e406'
//   const bgFill = light ? 'rgba(255,255,255,0.12)' : '#138C32'
//   const textFill = light ? '#FAF8F4' : '#FAF8F4'
//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 120 120"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-label="Great Minds Reunited logo"
//     >
//       {/* Outer ring */}
//       <circle cx="60" cy="60" r="58" fill={bgFill} stroke={gold} strokeWidth="2.5" />
//       {/* Inner decorative ring */}
//       <circle cx="60" cy="60" r="50" fill="none" stroke={gold} strokeWidth="0.8" strokeDasharray="3 4" />
//       {/* GMR monogram */}
//       <text
//         x="60"
//         y="68"
//         textAnchor="middle"
//         fontFamily="'Playfair Display', Georgia, serif"
//         fontWeight="700"
//         fontSize="32"
//         fill={textFill}
//         letterSpacing="1"
//       >
//         GMR
//       </text>
//       {/* Bottom tagline arc — simulated with straight text */}
//       <text
//         x="60"
//         y="86"
//         textAnchor="middle"
//         fontFamily="'DM Sans', sans-serif"
//         fontWeight="400"
//         fontSize="7"
//         fill={gold}
//         letterSpacing="3"
//       >
//         EST · 2024
//       </text>
//       {/* Top laurel line */}
//       <line x1="30" y1="42" x2="90" y2="42" stroke={gold} strokeWidth="0.6" />
//     </svg>
//   )
// }

// ─── Navigation ──────────────────────────────────────────────────────────────
type Page = 'home' | 'about' | 'empowerment' | 'businesses' | 'gallery' | 'talks'

const navItems: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'empowerment', label: 'Empowerment' },
  { id: 'businesses', label: 'Member Businesses' },
  { id: 'talks', label: 'Weekly Talks' },
  { id: 'gallery', label: 'Gallery' },
]

function Nav({ current, onNav }: { current: Page; onNav: (p: Page) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 lg:h-20">
        {/* Logo wordmark */}
        <button
          onClick={() => { onNav('home'); setMenuOpen(false) }}
          className="flex items-center gap-3 group"
        >
          <GmrLogo size={100} light={!scrolled && current === 'home'} />
          <div className={`hidden sm:block transition-colors duration-300 ${!scrolled && current === 'home' ? 'text-white' : 'text-[#1B4332]'}`}>
            <div className="font-serif font-700 text-sm leading-tight">Great Minds</div>
            <div className="font-serif font-400 text-xs text-[#e4e406] tracking-widest uppercase">Reunited</div>
          </div>
        </button>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => onNav(item.id)}
                className={`px-4 py-2 text-sm font-medium tracking-wide transition-all duration-200 rounded-full ${current === item.id
                  ? 'bg-[#138C32] text-[#e4e406]'
                  : scrolled || current !== 'home'
                    ? 'text-[#138C32] hover:text-[#e4e406] hover:bg-[#138C32]'
                    : 'text-[#e4e406] hover:text-[#e4e406] hover:bg-[#138C32]'
                  }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Join CTA */}
        <button
          onClick={() => onNav('about')}
          className="hidden lg:block px-5 py-2.5 bg-[#e4e406] text-[#138C32] text-sm font-medium rounded-full hover:bg-[#138C32] hover:text-[#e4e406] transition-colors duration-200"
        >
          Join GMR
        </button>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(m => !m)}
          className={`lg:hidden p-2 ${!scrolled && current === 'home' ? 'text-[#e4e406]' : 'text-[#138C32]'}`}
          aria-label="Toggle menu"
        >
          <div className="w-5 space-y-1.5">
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#DDD5C4] px-6 py-4 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { onNav(item.id); setMenuOpen(false) }}
              className={`block w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors ${current === item.id ? 'bg-[#138C32] text-[#e4e406]' : 'text-[#138C32] hover:bg-[#e4e406]'
                }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button className="w-full px-5 py-3 bg-[#e4e406] text-[#138C32] text-sm font-medium rounded-full hover:bg-[#138C32] hover:text-[#e4e406] transition-colors">
              Join GMR
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
function HomePage({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          {/* <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&h=1000&fit=crop&auto=format"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          /> */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#138C32]/88 via-[#138C32]/75 to-[#138C32]/90" />
          {/* Decorative grain overlay */}
          <div className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")' }}
          />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20 lg:pt-24">
          <div className="flex justify-center mb-8">
            <GmrLogo size={200} light />
          </div>
          <p className="text-[#e4e406] font-mono text-xs tracking-[0.4em] uppercase mb-5">
            Sanngo Secondary School Agege<br />
            <em className="italic font-400">(2005 Alumni Network)</em>
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-900 text-white leading-[1.05] mb-6">
            Great Minds<br />
            <em className="italic font-600 text-[#e4e406]">Reunited</em>
          </h1>
          <p className="text-white/75 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Where 2025 alumni reconnect, businesses flourish, and our community grows stronger together. Building bridges between our shared past and a brighter collective future.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNav('about')}
              className="px-8 py-4 bg-[#e4e406] text-[#138C32] font-medium text-sm tracking-wide rounded-full hover:bg-[#138C32] hover:text-[#e4e406] transition-all duration-200 hover:shadow-lg hover:shadow-[#C8973A]/30"
            >
              Discover Our Story
            </button>
            <button
              onClick={() => onNav('businesses')}
              className="px-8 py-4 bg-[#138C32] text-[#e4e406] border border-white/30 font-medium text-sm tracking-wide rounded-full hover:bg-[#e4e406] hover:text-[#138C32] transition-all duration-200 backdrop-blur-sm"
            >
              Member Businesses →
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs tracking-widest font-mono uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/30 relative overflow-hidden">
            <div className="w-full h-1/2 bg-white/70 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#138C32] py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: '80+', label: 'Active Members' },
              { value: '10', label: 'Empowerment Programs' },
              { value: '20+', label: 'Member Businesses' },
              { value: '6', label: 'Annual Programs' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="font-serif text-3xl font-700 text-[#e4e406]">{stat.value}</div>
                <div className="text-white/60 text-xs tracking-widest uppercase font-mono mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission teaser */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#e4e406] font-mono text-xs tracking-[0.35em] uppercase mb-4">Our Purpose</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-700 text-[#138C32] leading-tight mb-6">
              Connecting alumni<br />
              <em className="italic font-400">across generations</em>
            </h2>
            <p className="text-[#6B6355] text-lg leading-relaxed mb-6">
              Great Minds Reunited brings together former students from our secondary school into one vibrant community. We celebrate our shared roots, support each other's ventures, and create opportunities that transcend time and distance.
            </p>
            <p className="text-[#6B6355] leading-relaxed mb-8">
              From mentorship to business networking, from cultural events to empowerment programs — GMR is the thread that ties our alumni family together.
            </p>
            <button
              onClick={() => onNav('about')}
              className="inline-flex items-center gap-2 text-[#138C32] font-medium border-b-2 border-[#e4e406] pb-1 hover:text-[#e4e406] transition-colors"
            >
              Read our full story
              <span>→</span>
            </button>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop&auto=format"
                alt="Alumni gathering and networking"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -left-6 bg-[#e4e406] text-white p-5 rounded-xl shadow-xl">
              <div className="font-serif text-2xl text-[#138C32] font-700">GMR</div>
              <div className="text-xs text-[#138C32] mt-1 tracking-wider">Great Minds Reunited</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs preview */}
      <section className="py-20 bg-[#F0EBE0] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#e4e406] font-mono text-xs tracking-[0.35em] uppercase mb-3">What We Offer</p>
            <h2 className="font-serif text-4xl font-700 text-[#138C32]">Pillars of Our Community</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '🎓',
                title: 'Empowerment Programs',
                desc: 'Skills training, mentorship, financial support and professional development initiatives designed to uplift every member.',
                page: 'empowerment' as Page,
              },
              {
                icon: '🏪',
                title: 'Business Directory',
                desc: "Discover and patronize businesses owned and operated by our fellow GMR alumni — buy from your own.",
                page: 'businesses' as Page,
              },
              {
                icon: '🤝',
                title: 'Alumni Network',
                desc: 'Stay connected with classmates from every GMRians through our events, reunions, and digital community.',
                page: 'about' as Page,
              },
            ].map(card => (
              <button
                key={card.title}
                onClick={() => onNav(card.page)}
                className="text-left bg-white p-8 rounded-2xl border border-[#DDD5C4] hover:border-[#1B4332] hover:shadow-lg transition-all duration-300 group"
              >
                <div className="text-4xl mb-5">{card.icon}</div>
                <h3 className="font-serif text-xl font-600 text-[#1B4332] mb-3 group-hover:text-[#138C32] transition-colors">
                  {card.title}
                </h3>
                <p className="text-[#6B6355] text-sm leading-relaxed">{card.desc}</p>
                <div className="mt-5 text-[#e4e406] text-sm font-medium">Learn more →</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 px-6 bg-[#138C32]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-[#e4e406] text-5xl mb-8 font-serif">"</div>
          <blockquote className="font-serif text-2xl lg:text-3xl font-400 italic text-white/90 leading-relaxed mb-8">
            Being part of GMR gave me not just connections, but a genuine support system. Two of my biggest clients today are fellow alumni. This network is real.
          </blockquote>
          <div className="text-[#e4e406] font-mono text-xs tracking-widest uppercase">
            Adaeze Okonkwo — Class of 2008, Founder of Apex Logistics
          </div>
        </div>
      </section>

      {/* Upcoming events teaser */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#e4e406] font-mono text-xs tracking-[0.35em] uppercase mb-2">Calendar</p>
              <h2 className="font-serif text-3xl font-700 text-[#138C32]">Upcoming Events</h2>
            </div>
            <button className="text-sm text-[#138C32] font-medium border-b border-[#138C32] hover:text-[#e4e406] hover:border-[#e4e406] transition-colors hidden sm:block">
              View all events →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                date: 'Aug 15, 2026',
                title: 'Annual GMR Reunion Dinner',
                location: 'To be Decided',
                type: 'Social',
              },
              {
                date: 'Sep 6, 2026',
                title: 'Youth Empowerment Summit',
                location: 'Virtual',
                type: 'Empowerment',
              },
              {
                date: 'Oct 3, 2026',
                title: 'Business Networking Fair',
                location: 'To be Decided',
                type: 'Business',
              },
            ].map(event => (
              <div
                key={event.title}
                className="flex gap-4 p-6 bg-white rounded-xl border border-[#e4e406] hover:border-[#138C32] transition-all duration-200 group cursor-pointer"
              >
                <div className="shrink-0 w-14 text-center">
                  <div className="bg-[#138C32] text-[#e4e406] text-xs font-mono rounded-t-lg py-1">
                    {event.date.split(' ')[0].slice(0, 3).toUpperCase()}
                  </div>
                  <div className="bg-[#F0EBE0] text-[#138C32] text-xl font-serif font-700 rounded-b-lg py-2">
                    {event.date.split(' ')[1].replace(',', '')}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="inline-block text-[10px] font-mono tracking-widest text-[#e4e406] uppercase mb-1">
                    {event.type}
                  </span>
                  <h4 className="font-serif font-600 text-[#138C32] text-sm leading-snug mb-1 group-hover:text-[#e4e406] transition-colors">
                    {event.title}
                  </h4>
                  <p className="text-[#6B6355] text-xs">{event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage() {
  const executives = [
    { name: 'Bldr. Tolulope Agbeniyi', role: 'Founding Member', class: "Class of '05", img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mr. Bamgbopa Oluwaseun Sunday', role: 'Founding Member', class: "Class of '07", img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mr. Akinola Olusola', role: 'Founding Member & Admin', class: "Class of '09", img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mr. Sofoluwe Gbenga', role: 'Founding Member', class: "Class of '10", img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mr. Oni Adewumi', role: 'Founding Member', class: "Class of '11", img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mr. Oriyomi Sikiru', role: 'Founding Member', class: "Class of '06", img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop&auto=format' },
    { name: 'Dr. Oguntolu Moses', role: 'Founding Member', class: "Class of '06", img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mrs. Yetunde', role: 'Admin', class: "Class of '06", img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mrs. Oriyomi', role: 'Admin', class: "Class of '06", img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mr. Musa', role: 'Admin', class: "Class of '06", img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop&auto=format' },
    { name: 'Mrs. Kubura', role: 'Admin', class: "Class of '06", img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop&auto=format' },
  ]

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 px-6 bg-[#138C32] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&h=600&fit=crop&auto=format"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-[#e4e406] font-mono text-xs tracking-[0.4em] uppercase mb-4">Our Story</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-700 text-white mb-6">About Us</h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Founded on the bonds forged in the classrooms and hallways of our beloved secondary school, GMR is more than an alumni group — it is a movement.
          </p>
        </div>
      </section>

      {/* History */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">

          <div>
            <p className="text-[#e4e406] font-mono text-xs tracking-[0.35em] uppercase mb-4">Our History</p>
            <h2 className="font-serif text-4xl font-700 text-[#138C32] mb-6 leading-tight">
              How Great Minds<br />
              <em className="italic font-400">came together</em>
            </h2>
            <div
              className="space-y-4 text-[#6B6355] leading-relaxed max-h-[400px] overflow-y-auto pr-4 history-scroll"
              style={{
                maskImage: 'linear-gradient(to bottom, transparent 0%, black 24px, black calc(100% - 24px), transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 24px, black calc(100% - 24px), transparent 100%)',
              }}
            >
              <p>
                The history of GMR (Great Minds Reunited) dates back to 2015, when the idea of creating a close-knit group of friends was first conceived.
                The original idea was initiated by Bamgbopa Oluwaseun Sunday, Akinola Olusola, and Sofoluwe Gbenga, and was subsequently brought to the attention of Tolulope Agbeniyi.
                However, as arrangements and plans progressed, circumstances and personal schedules made it difficult for the original initiators to remain actively involved in the early stages of establishing the group.
                As a result, Tolulope Agbeniyi, together with Oni Adewumi, Oriyomi Sikiru, and Ogun Moses, took the initiative to bring the idea to life. At that time, the group was known as “League of Friends.”
              </p>
              <p>
                <h3 className="font-serif font-600 font-bold text-[#138C32] mb-1">The Beginning – League of Friends</h3>
                In its early years, the group was built around friendship, brotherhood, mutual support, and the desire to know one another more deeply.

                The group held physical meetings quarterly, rotating the meetings among the homes of the four members. This meant that, over the course of a year, each member had the opportunity to host the group.

                These gatherings were more than just social meetings. They were intended to strengthen friendships, build lasting bonds, encourage one another, provide mutual support, and promote genuine brotherly love.

                Over time, the relationships extended beyond the members themselves. Our fiancées and wives also began developing friendships and connections with one another, gradually creating a wider sense of family within the group.
              </p>
              <div>
                <h3 className="font-serif font-600 font-bold text-[#138C32] mb-1">The Transition to GMR</h3>
                <p>After several years, the quarterly physical meetings became increasingly difficult to sustain. The geographical distance between members, together with the financial and logistical costs involved in travelling and hosting meetings, began to discourage regular physical gatherings.</p><br />

                <p>Recognising these challenges, the group decided to embrace an online platform. This presented an opportunity not only to maintain the existing relationships but also to expand the family by welcoming more friends and like-minded individuals particularly alumni of Sanngo Senior Secondary School 2005 Set. </p><br />

                <p>It was during this period of transformation that the group was renamed <strong className="font-bold text-[#138C32]">GMR – Great Minds Reunited</strong>.</p><br />

                <p>The name Great Minds Reunited was introduced by the first set of administrators of the group, led by our late sister, Omoyele Balikis,Agbeniyi Tolu, Oluwaseun Bamgbopa, Akinola Olusola and Moses Oguntolu</p><br />

                <p>The new name represented the vision of bringing great minds and old friends together, regardless of distance, while creating a stronger and more inclusive family.</p>
              </div>

              <div>
                <h3 className="font-serif font-600 font-bold text-[#138C32] mb-1">Our Constitution and Values</h3>

                <p>From its early days, the group recognised the importance of having structure, accountability, and shared values. An existing constitution was therefore adopted to guide the behaviour, responsibilities, activities, and general operations of the group.</p><br />

                <p>The constitution has continued to provide a framework for maintaining respect, unity, discipline, friendship, and mutual responsibility among members.</p>
              </div>

              <div>
                <h3 className="font-serif font-600 font-bold text-[#138C32] mb-1">The Growth of GMR</h3>
                <p>What began with just four founding members has, by the grace of God, grown into a much larger family of over 80 members.</p><br />

                <p>This remarkable growth is a testament to the strength of the original vision and the commitment of successive members and yearly nominated administrators of the group who all have continued to nurture and develop the group.</p><br />

                <p>GMR has evolved from a small circle of friends meeting physically in one another's homes into a wider family connected by friendship, unity, support, shared experiences, and a common desire to see one another succeed.</p><br />
              </div>

              <div>
                <h3 className="font-serif font-600 font-bold text-[#138C32] mb-1">Our Founding Members</h3>

                <p>In recognition of the history and origins of GMR, those who were instrumental in bringing the original idea to life in 2015 are recognised as the Founding Members of the group.</p><br />

                <p>Their vision and initiative laid the foundation upon which the GMR family that exists today was built.</p><br />

                <p>From League of Friends to Great Minds Reunited, the journey has been one of friendship, growth, resilience, unity, family and one of many exploits.</p><br />

                <p>May GMR continue to grow from strength to strength, and may the bonds that brought us together in 2015 continue to unite us for many years to come.</p><br />
              </div>

              <div>
                <p>Great Minds Reunited – GMR </p>
                <p>Together we do great exploits</p>
              </div>

              <div className="font-bold text-[#138C32]">
                Written By <br />
                Bldr. Tolulope Agbeniyi
              </div>
            </div>
          </div>



          {/* <div>
            <p className="text-[#e4e406] font-mono text-xs tracking-[0.35em] uppercase mb-4">Our History</p>
            <h2 className="font-serif text-4xl font-700 text-[#138C32] mb-6 leading-tight">
              How Great Minds<br />
              <em className="italic font-400">came together</em>
            </h2>
            <div className="space-y-4 text-[#6B6355] leading-relaxed">
              <p>
                The history of GMR (Great Minds Reunited) dates back to 2015, when the idea of creating a close-knit group of friends was first conceived.

                The original idea was initiated by Bamgbopa Oluwaseun Sunday, Akinola Olusola, and Sofoluwe Gbenga, and was subsequently brought to the attention of Tolulope Agbeniyi.

                However, as arrangements and plans progressed, circumstances and personal schedules made it difficult for the original initiators to remain actively involved in the early stages of establishing the group.

                As a result, Tolulope Agbeniyi, together with Oni Adewumi, Oriyomi Sikiru, and Ogun Moses, took the initiative to bring the idea to life. At that time, the group was known as “League of Friends.”
              </p>
              <p>
                Our school produced remarkable individuals — doctors, lawyers, entrepreneurs, artists, engineers, and public servants. Yet many of us went years without connection after graduation. GMR was created to change that, to rebuild and sustain the network that once formed naturally within our school walls.
              </p>
              <p>
                Today, we are proud to count over 240 active members spanning 18 graduating classes, operating chapters across major Nigerian cities and in the diaspora.
              </p>
            </div>
          </div> */}
          <div className="space-y-5">
            {[
              { year: '2015', title: 'GMR Founded', desc: 'Inaugural meeting of 7 alumni using the house of one of the members.' },
              { year: '2021', title: 'First Reunion', desc: 'Over 30 alumni gathered for the inaugural reunion dinner, reconnecting each other after 16 years of graduating.' },
              { year: '2021', title: 'Empowerment Initiative Launched', desc: "GMR Launched the first empowerment by supporting and empowering more than 3 alumni in growing their businesse." },
              // { year: '2025', title: 'Business Directory Goes Live', desc: 'Member business portal launched with 40+ registered enterprises, facilitating intra-community commerce.' },
              { year: '2026', title: 'Diaspora Chapter Opened', desc: 'GMR-DIASPORA chapter established, connecting alumni across The UK, France, Australia and the rest of the world.' },
            ].map(item => (
              <div key={item.year + item.title} className="flex gap-4">
                <div className="shrink-0">
                  <div className="w-12 h-12 bg-[#138C32] rounded-full flex items-center justify-center">
                    <span className="text-[#e4e406] font-mono text-[10px] font-500">{item.year}</span>
                  </div>
                </div>
                <div className="pt-2 border-l border-[#DDD5C4] pl-4 pb-4">
                  <h4 className="font-serif font-600 text-[#138C32] mb-1">{item.title}</h4>
                  <p className="text-[#6B6355] text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#F0EBE0] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#138C32] p-8 rounded-2xl">
              <div className="text-[#e4e406] font-mono text-xs tracking-widest uppercase mb-4">Mission</div>
              <p className="text-white/90 font-serif text-lg leading-relaxed italic">
                "We are one body, that should be ready to grow in truth, honesty, love and harmony. Ready to help one another, in as much as we keep our fire of transparency burning."
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-[#DDD5C4]">
              <div className="text-[#e4e406] font-mono text-xs tracking-widest uppercase mb-4">Vision</div>
              <p className="text-[#138C32] font-serif text-lg leading-relaxed italic">
                "Bringing together one love, bond and growth in all spheres among ourselves. And create our set being the most excellent from SOSSA."
              </p>
            </div>
            <div className="bg-[#e4e406] p-8 rounded-2xl">
              <div className="text-[#138C32] font-mono text-xs tracking-widest uppercase mb-4">Core Values</div>
              <ul className="space-y-2 text-white font-serif text-sm">
                {['Unity & Brotherhood', 'Excellence & Integrity', 'Mutual Empowerment', 'Community Service', 'Innovation'].map(v => (
                  <li key={v} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-white rounded-full" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Team */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#e4e406] font-mono text-xs tracking-[0.35em] uppercase mb-3">Leadership</p>
            <h2 className="font-serif text-4xl font-700 text-[#138C32]">Executive Admins & Founding Members</h2>
            <p className="text-[#6B6355] mt-3 max-w-lg mx-auto">
              Our elected executives serve two-year terms and are drawn from across our graduating classes.
            </p>
          </div>
          <div className="grid sm:grid-cols-4 lg:grid-cols-3 gap-8">
            {executives.map(exec => (
              <div key={exec.name} className="group text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <img
                    src={exec.img}
                    alt={exec.name}
                    className="w-full h-full rounded-full object-cover ring-4 ring-[#F0EBE0] group-hover:ring-[#138C32] transition-all duration-300"
                  />
                </div>
                <h3 className="font-serif font-600 text-[#138C32] text-lg">{exec.name}</h3>
                <p className="text-[#C8973A] font-medium text-sm mt-0.5">{exec.role}</p>
                {/* <p className="text-[#6B6355] font-mono text-xs tracking-wider mt-1">{exec.class}</p> */}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="py-20 bg-[#1B4332] px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-700 text-white mb-4">Ready to reconnect?</h2>
          <p className="text-white/70 leading-relaxed mb-8">
            If you attended our secondary school, you belong here. Membership is open to all alumni — there are no barriers, only open arms.
          </p>
          <button className="px-8 py-4 bg-[#e4e406] text-white font-medium rounded-full hover:bg-[#B5842E] transition-colors">
            Apply for Membership
          </button>
        </div>
      </section>
    </div>
  )
}

// ─── EMPOWERMENT PAGE ─────────────────────────────────────────────────────────
function EmpowermentPage() {
  const [activeProgram, setActiveProgram] = useState(0)
  const [comingSoonTab, setComingSoonTab] = useState<number | null>(null)

const handleTabClick = (i: number) => {
  if (i === 0) {
    setActiveProgram(i)
    setComingSoonTab(null)
    return
  }
  // Disabled tab — show "coming soon" briefly instead of switching
  setComingSoonTab(i)
  setTimeout(() => setComingSoonTab(null), 2000)
}

  const categories = [
  {
    tag: 'Business',
    icon: '💻',
    label: 'Empowerment Programs',
    items: [
      {
        title: 'Web Design Bootcamp',
        status: 'Enrolling Now',
        duration: '12 Weeks',
        cohort: 'Cohort 3 · Sept 2026',
        desc: 'Learn HTML, CSS, JavaScript and modern frameworks to build real-world websites.',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Social Media Management',
        status: 'Enrolling Now',
        duration: '6 Weeks',
        cohort: 'Cohort 3 · Sept 2026',
        desc: 'Master content strategy, analytics, and brand growth across platforms.',
        image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Data Entry & Analysis',
        status: 'Enrolling Now',
        duration: '4 Weeks',
        cohort: 'Cohort 3 · Sept 2026',
        desc: 'Build core spreadsheet, data cleaning, and reporting skills for office roles.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Digital Marketing Essentials',
        status: 'Enrolling Now',
        duration: '8 Weeks',
        cohort: 'Cohort 3 · Sept 2026',
        desc: 'Understand SEO, paid ads, and campaign strategy to grow any business online.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=450&fit=crop&auto=format',
      },
    ],
  },
  {
    tag: 'Business',
    icon: '🚀',
    label: 'Entrepreneurship Academy',
    items: [
      {
        title: 'Business Plan Writing',
        status: 'Applications Open',
        duration: '2 Weeks',
        cohort: 'Cohort 2 · Oct 2026',
        desc: 'Turn your idea into a fundable, structured business plan.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Access to Micro-Funding',
        status: 'Applications Open',
        duration: 'Ongoing',
        cohort: 'Rolling',
        desc: 'Apply for GMR seed funding between ₦100k and ₦500k for qualifying ventures.',
        image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Mentorship Matching',
        status: 'Applications Open',
        duration: '8 Weeks',
        cohort: 'Cohort 2 · Oct 2026',
        desc: 'Get paired one-on-one with a successful GMR business owner in your field.',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Market Entry Strategy',
        status: 'Applications Open',
        duration: '3 Weeks',
        cohort: 'Cohort 2 · Oct 2026',
        desc: 'Learn how to validate, price, and launch into new markets confidently.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=700&h=450&fit=crop&auto=format',
      },
    ],
  },
  {
    tag: 'Leadership',
    icon: '🏛️',
    label: 'Leadership Pipeline',
    items: [
      {
        title: 'Executive Coaching',
        status: 'Coming Soon',
        duration: '6 Months',
        cohort: 'Cohort 1 · Jan 2027',
        desc: 'One-on-one coaching sessions with senior industry executives.',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Workshops & Simulations',
        status: 'Coming Soon',
        duration: '6 Months',
        cohort: 'Cohort 1 · Jan 2027',
        desc: 'Hands-on leadership simulations covering crisis management and strategy.',
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Executive Network Access',
        status: 'Coming Soon',
        duration: 'Ongoing',
        cohort: 'Cohort 1 · Jan 2027',
        desc: 'Gain access to a curated network of alumni in senior leadership roles.',
        image: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Conference Sponsorship',
        status: 'Coming Soon',
        duration: 'Annual',
        cohort: 'Cohort 1 · Jan 2027',
        desc: 'Selected participants receive sponsored attendance to major industry conferences.',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&h=450&fit=crop&auto=format',
      },
    ],
  },
  {
    tag: 'Finance',
    icon: '💰',
    label: 'Financial Literacy Workshop',
    items: [
      {
        title: 'Personal Finance Basics',
        status: 'Recurring · Monthly',
        duration: '1 Day',
        cohort: 'Every First Weekend',
        desc: 'Budgeting, saving, and debt management fundamentals for everyday life.',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Investment Fundamentals',
        status: 'Recurring · Monthly',
        duration: '1 Day',
        cohort: 'Every First Weekend',
        desc: 'Understand stocks, bonds, and mutual funds within the Nigerian market.',
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'Pension Planning',
        status: 'Recurring · Monthly',
        duration: '1 Day',
        cohort: 'Every First Weekend',
        desc: 'Learn how to plan and optimise your retirement savings account (RSA).',
        image: 'https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?w=700&h=450&fit=crop&auto=format',
      },
      {
        title: 'GMR Cooperative Access',
        status: 'Recurring · Monthly',
        duration: 'Ongoing',
        cohort: 'Open Enrollment',
        desc: 'Join the GMR members-only savings and loan cooperative scheme.',
        image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=700&h=450&fit=crop&auto=format',
      },
    ],
  },
]

const c = categories[activeProgram]

  // const programs = [
  //   {
  //     title: 'Empowerment Programs',
  //     tag: 'Digital & Tech',
  //     icon: '💻',
  //     status: 'Enrolling Now',
  //     duration: '12 Weeks',
  //     cohort: 'Cohort 3 · Sept 2026',
  //     desc: 'A comprehensive digital skills bootcamp covering web design, social media management, data entry, and digital marketing. Certified by the Lagos State Employment Trust Fund.',
  //     outcomes: ['Digital literacy certification', 'Portfolio development', 'Job placement support', 'LinkedIn profile optimization'],
  //     image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&h=450&fit=crop&auto=format',
  //   },
  //   {
  //     title: 'Entrepreneurship Academy',
  //     tag: 'Business',
  //     icon: '🚀',
  //     status: 'Applications Open',
  //     duration: '8 Weeks',
  //     cohort: 'Cohort 2 · Oct 2026',
  //     desc: 'From idea to execution — this program equips aspiring alumni entrepreneurs with business plan writing, access to micro-funding, and one-on-one mentorship from successful GMR business owners.',
  //     outcomes: ['Business plan certification', 'Access to GMR seed fund (₦100k–₦500k)', 'Mentor assignment', 'Market entry strategy'],
  //     image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&h=450&fit=crop&auto=format',
  //   },
  //   {
  //     title: 'Leadership Pipeline',
  //     tag: 'Leadership',
  //     icon: '🏛️',
  //     status: 'Coming Soon',
  //     duration: '6 Months',
  //     cohort: 'Cohort 1 · Jan 2027',
  //     desc: 'A flagship leadership development program that prepares high-potential alumni for senior roles in their industries and in community service through intensive coaching, workshops, and exposure.',
  //     outcomes: ['Certified leadership competencies', 'Executive network access', 'Sponsored conference attendance', 'Alumni leadership award'],
  //     image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&h=450&fit=crop&auto=format',
  //   },
  //   {
  //     title: 'Financial Literacy Workshop',
  //     tag: 'Finance',
  //     icon: '💰',
  //     status: 'Recurring · Monthly',
  //     duration: '2 Days',
  //     cohort: 'Every First Weekend',
  //     desc: 'Free monthly workshops covering personal finance, investment basics, pension planning, and understanding the Nigerian capital market. Open to all GMR members and their families.',
  //     outcomes: ['Investment fundamentals', 'Budgeting toolkit', 'Stock market intro', 'Access to GMR cooperative'],
  //     image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&h=450&fit=crop&auto=format',
  //   },
  // ]

  // const p = programs[activeProgram]

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 px-6 overflow-hidden bg-[#FAF8F4]">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
          <img
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop&auto=format"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="text-[#e4e406] font-mono text-xs tracking-[0.4em] uppercase mb-4">GMR Initiative</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-700 text-[#138C32] mb-6 leading-tight">
            Empowerment<br />
            <em className="italic font-400">Programs</em>
          </h1>
          <p className="text-[#6B6355] text-lg leading-relaxed max-w-2xl">
            We believe every GMR member deserves the tools to thrive. Our programs are free or heavily subsidised, designed by alumni for alumni, and grounded in real-world outcomes.
          </p>
        </div>
      </section>


      {/* Program tabs */}
<section className="sticky top-16 z-30 bg-white border-b border-[#DDD5C4] px-6">
  <div className="max-w-7xl mx-auto overflow-x-auto">
    <div className="flex gap-1 py-3 min-w-max">
      {categories.map((cat, i) => (
        <div key={cat.label} className="relative">
          <button
            onClick={() => handleTabClick(i)}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              activeProgram === i
                ? 'bg-[#138C32] text-white'
                : i === 0
                ? 'text-[#6B6355] hover:text-[#1B4332] hover:bg-[#F0EBE0]'
                : 'text-[#6B6355]/40 cursor-not-allowed hover:bg-[#F0EBE0]/50'
            }`}
          >
            <span>{cat.icon}</span>
            {cat.label}
            {i !== 0 && (
              <span className="ml-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#C8973A]/15 text-[#C8973A]">
                Soon
              </span>
            )}
          </button>

          {/* Coming soon tooltip */}
          {comingSoonTab === i && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-[#1B4332] text-white text-xs font-mono rounded-lg whitespace-nowrap shadow-lg z-40 animate-in fade-in">
              🚧 Coming Soon
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1B4332] rotate-45" />
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Program tabs
      <section className="sticky top-16 z-30 bg-white border-b border-[#DDD5C4] px-6">
        <div className="max-w-7xl mx-auto overflow-x-auto">
          <div className="flex gap-1 py-3 min-w-max">
            {categories.map((prog, i) => (
              <button
                key={prog.tag}
                onClick={() => setActiveProgram(i)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${activeProgram === i
                  ? 'bg-[#138C32] text-white'
                  : 'text-[#6B6355] hover:text-[#1B4332] hover:bg-[#F0EBE0]'
                  }`}
              >
                <span>{prog.icon}</span>
                {prog.tag}
              </button>
            ))}
          </div>
        </div>
      </section> */}


      {/* Active category detail grid */}
<section className="py-16 px-6">
  <div className="max-w-7xl mx-auto">
    <div className="flex items-center gap-3 mb-10">
      <span className="px-3 py-1 bg-[#1B4332]/10 text-[#1B4332] font-mono text-xs rounded-full">{c.tag}</span>
      <h2 className="font-serif text-3xl font-700 text-[#1B4332]">{c.label}</h2>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      {c.items.map((item) => (
        <div key={item.title} className="bg-white border border-[#DDD5C4] rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
          <div className="aspect-[3/2] overflow-hidden">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-6">
            {/* <span className={`inline-block mb-3 px-3 py-1 font-mono text-xs rounded-full ${item.status.includes('Enrolling') || item.status.includes('Open') ? 'bg-green-100 text-green-700' : item.status.includes('Recurring') ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
              {item.status}
            </span> */}
            <h3 className="font-serif text-xl font-600 text-[#1B4332] mb-2">{item.title}</h3>
            {/* <div className="flex gap-4 text-sm text-[#6B6355] font-mono mb-3">
              <span>⏱ {item.duration}</span>
              <span>📅 {item.cohort}</span>
            </div> */}
            <p className="text-[#6B6355] leading-relaxed text-sm mb-5">{item.desc}</p>
            {/* <button className="px-5 py-2 bg-[#1B4332] text-white text-sm font-medium rounded-full hover:bg-[#15372A] transition-colors">
              Apply Now
            </button> */}
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Active program detail
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1 bg-[#1B4332]/10 text-[#1B4332] font-mono text-xs rounded-full">{p.tag}</span>
              <span className={`px-3 py-1 font-mono text-xs rounded-full ${p.status.includes('Enrolling') || p.status.includes('Open') ? 'bg-green-100 text-green-700' : p.status.includes('Recurring') ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                {p.status}
              </span>
            </div>
            <h2 className="font-serif text-4xl font-700 text-[#1B4332] mb-3">{p.title}</h2>
            <div className="flex gap-5 text-sm text-[#6B6355] font-mono mb-6">
              <span>⏱ {p.duration}</span>
              <span>📅 {p.cohort}</span>
            </div>
            <p className="text-[#6B6355] leading-relaxed text-lg mb-8">{p.desc}</p>
            <div className="mb-8">
              <h4 className="font-serif font-600 text-[#1B4332] mb-4">What You'll Walk Away With</h4>
              <ul className="space-y-3">
                {p.outcomes.map(o => (
                  <li key={o} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#C8973A]/20 text-[#C8973A] flex items-center justify-center text-xs shrink-0">✓</span>
                    <span className="text-[#6B6355]">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-[#1B4332] text-white text-sm font-medium rounded-full hover:bg-[#15372A] transition-colors">
                Apply Now
              </button>
              <button className="px-6 py-3 border border-[#DDD5C4] text-[#1B4332] text-sm font-medium rounded-full hover:border-[#1B4332] transition-colors">
                Download Brochure
              </button>
            </div>
          </div>
          <div className="aspect-[3/2] rounded-2xl overflow-hidden">
            <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
          </div>
        </div>
      </section> */}

      {/* Impact numbers */}
      <section className="py-16 bg-[#1B4332] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-700 text-white">Program Impact So Far</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 text-center">
            {[
              { n: 'Over 6', label: 'Business Empowered' },
              { n: 'Over ₦2.5M', label: 'Empowerment Fund Disbursed' },
              // { n: 'Over 82%', label: 'Job Placement Rate' },
              { n: '3', label: 'New Businesses Launched' },
            ].map(item => (
              <div key={item.label}>
                <div className="font-serif text-4xl font-700 text-[#C8973A] mb-2">{item.n}</div>
                <div className="text-white/60 font-mono text-xs tracking-widest uppercase">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-[#F0EBE0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C8973A] font-mono text-xs tracking-[0.35em] uppercase mb-3">Alumni Voices</p>
            <h2 className="font-serif text-3xl font-700 text-[#1B4332]">Stories of Transformation</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                quote: "The Entrepreneurship Academy didn't just give me a business plan — it gave me the confidence to launch. My catering business hit ₦2M revenue in the first year.",
                name: 'Chidinma Eze',
                detail: "Class of '12 · Skills Forward Alumni",
                img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&auto=format',
              },
              {
                quote: "I came to the financial literacy workshop expecting a lecture. I left with an actual investment portfolio and a clear savings plan. Free, practical, no-nonsense.",
                name: 'Tunde Fashola',
                detail: "Class of '09 · Financial Literacy Alumnus",
                img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&auto=format',
              },
              {
                quote: "Skills Forward connected me to my first remote job. My trainer was a GMR alumni herself — she knew exactly what employers were looking for.",
                name: 'Blessing Obi',
                detail: "Class of '15 · Skills Forward Graduate",
                img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&auto=format',
              },
            ].map(t => (
              <div key={t.name} className="bg-white p-6 rounded-2xl border border-[#DDD5C4]">
                <p className="text-[#C8973A] text-3xl font-serif mb-3">"</p>
                <p className="text-[#6B6355] leading-relaxed text-sm mb-5">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-serif font-600 text-[#1B4332] text-sm">{t.name}</div>
                    <div className="text-[#6B6355] font-mono text-[10px] tracking-wider">{t.detail}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// ─── BUSINESSES PAGE ──────────────────────────────────────────────────────────
function BusinessesPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Food & Dining', 'Technology', 'Health', 'Fashion', 'Finance', 'Education', 'Logistics']

  const businesses = [
    { name: 'Apex Logistics Ltd', owner: 'Adaeze Okonkwo', class: "Class of '08", cat: 'Logistics', desc: 'Full-service freight and last-mile delivery across Nigeria and West Africa.', location: 'Lagos', verified: true, img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=250&fit=crop&auto=format' },
    { name: "Chidinma's Kitchen", owner: 'Chidinma Eze', class: "Class of '12", cat: 'Food & Dining', desc: 'Authentic Nigerian cuisine for events, office catering, and weekly meal boxes.', location: 'Abuja', verified: true, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=250&fit=crop&auto=format' },
    { name: 'TechBridge Solutions', owner: 'Emeka Nwosu', class: "Class of '10", cat: 'Technology', desc: 'Custom software development, mobile apps, and IT consulting for SMEs.', location: 'Lagos', verified: true, img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop&auto=format' },
    { name: 'Zuri Naturals', owner: 'Toyin Adebayo', class: "Class of '13", cat: 'Fashion', desc: 'Organic skincare and haircare products rooted in traditional West African botanicals.', location: 'Ibadan', verified: false, img: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=250&fit=crop&auto=format' },
    { name: 'Vital Health Clinic', owner: 'Dr. Bola Martins', class: "Class of '04", cat: 'Health', desc: 'Primary healthcare services, lab diagnostics, and telemedicine consultations.', location: 'Lagos', verified: true, img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=250&fit=crop&auto=format' },
    { name: 'EduFirst Tutors', owner: 'Ngozi Okafor', class: "Class of '10", cat: 'Education', desc: 'WAEC/NECO/JAMB preparation classes and one-on-one academic tutoring.', location: 'Port Harcourt', verified: true, img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop&auto=format' },
    { name: 'PalmPay Financial', owner: 'Segun Adesanya', class: "Class of '07", cat: 'Finance', desc: 'Microfinance services, business loans, and cooperative investment products.', location: 'Lagos', verified: true, img: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=400&h=250&fit=crop&auto=format' },
    { name: 'FreshFarm Organics', owner: 'Temi Olatunji', class: "Class of '14", cat: 'Food & Dining', desc: 'Farm-fresh produce delivery and organic food subscription boxes.', location: 'Ogun', verified: false, img: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=250&fit=crop&auto=format' },
    { name: 'CodeCraft Academy', owner: 'Femi Adeleke', class: "Class of '11", cat: 'Education', desc: 'In-person and online coding bootcamps for beginners and intermediate learners.', location: 'Lagos', verified: true, img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop&auto=format' },
  ]

  const filtered = businesses.filter(b => {
    const matchCat = filter === 'All' || b.cat === filter
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) || b.owner.toLowerCase().includes(search.toLowerCase()) || b.desc.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 px-6 bg-[#FAF8F4] border-b border-[#DDD5C4]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C8973A] font-mono text-xs tracking-[0.4em] uppercase mb-4">Shop GMR</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-700 text-[#1B4332] mb-5">Member Businesses</h1>
          <p className="text-[#6B6355] text-lg leading-relaxed max-w-xl mx-auto">
            Support businesses built by our own. Every purchase, every referral, every contract with a fellow alumnus strengthens our whole community.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="sticky top-16 z-30 bg-white border-b border-[#DDD5C4] px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative flex-1 max-w-sm">
            <input
              type="text"
              placeholder="Search businesses or owners..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#DDD5C4] text-sm text-[#1A1612] placeholder:text-[#6B6355] focus:outline-none focus:border-[#1B4332] bg-[#FAF8F4]"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6355] text-sm">🔍</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${filter === cat ? 'bg-[#1B4332] text-white' : 'bg-[#F0EBE0] text-[#6B6355] hover:bg-[#E5DDD0]'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Business grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-[#6B6355]">
              <div className="text-4xl mb-4">🔎</div>
              <p className="font-serif text-xl">No businesses match your search.</p>
              <button onClick={() => { setSearch(''); setFilter('All') }} className="mt-4 text-sm text-[#C8973A] underline">Clear filters</button>
            </div>
          ) : (
            <>
              <p className="text-[#6B6355] font-mono text-xs mb-6 tracking-wider">
                Showing {filtered.length} of {businesses.length} businesses
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.map(biz => (
                  <div key={biz.name} className="group bg-white rounded-2xl border border-[#DDD5C4] overflow-hidden hover:border-[#1B4332] hover:shadow-lg transition-all duration-300">
                    <div className="relative aspect-[8/5] overflow-hidden bg-[#F0EBE0]">
                      <img
                        src={biz.img}
                        alt={biz.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-[#1B4332] font-mono text-[10px] rounded-full">
                          {biz.cat}
                        </span>
                        {biz.verified && (
                          <span className="px-2.5 py-1 bg-[#1B4332] text-white font-mono text-[10px] rounded-full flex items-center gap-1">
                            ✓ Verified
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif font-700 text-[#1B4332] text-lg mb-1 group-hover:text-[#C8973A] transition-colors">
                        {biz.name}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-[#6B6355] font-mono mb-3">
                        <span>{biz.owner}</span>
                        <span>·</span>
                        <span>{biz.class}</span>
                        <span>·</span>
                        <span>📍 {biz.location}</span>
                      </div>
                      <p className="text-[#6B6355] text-sm leading-relaxed">{biz.desc}</p>
                      <button className="mt-4 text-[#C8973A] text-sm font-medium hover:text-[#B5842E] transition-colors">
                        View Business →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* List your business CTA */}
      <section className="py-16 mx-6 mb-12 bg-[#1B4332] rounded-3xl px-8 max-w-7xl lg:mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-serif text-3xl font-700 text-white mb-3">
              Own a business?<br />
              <em className="italic font-400 text-[#E8B85C]">List it for free.</em>
            </h2>
            <p className="text-white/70 leading-relaxed">
              GMR members list their businesses at no cost. Get discovered by 240+ fellow alumni, receive referrals, and join our Buy-GMR campaign.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
            <button className="px-7 py-3.5 bg-[#C8973A] text-white font-medium rounded-full hover:bg-[#B5842E] transition-colors">
              List Your Business
            </button>
            <button className="px-7 py-3.5 bg-white/10 text-white border border-white/20 font-medium rounded-full hover:bg-white/20 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

// ─── WEEKLY TALKS PAGE ────────────────────────────────────────────────────────
function TalksPage() {
  const [filter, setFilter] = useState<'all' | 'talk' | 'lecture' | 'panel'>('all')

  const talks = [
    {
      id: 1,
      type: 'lecture' as const,
      title: 'Building Generational Wealth in the Nigerian Economy',
      speaker: 'Dr. Chukwuemeka Eze',
      speakerRole: 'GMR President & Investment Analyst',
      date: 'July 12, 2026',
      duration: '54 min',
      description: 'A practical walkthrough of investment vehicles available to everyday Nigerians — stocks, real estate, mutual funds, and the GMR cooperative model.',
      tags: ['Finance', 'Investment', 'Wealth'],
      thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=350&fit=crop&auto=format',
      featured: true,
    },
    {
      id: 2,
      type: 'talk' as const,
      title: 'From Employee to Employer: My 5-Year Journey',
      speaker: 'Adaeze Okonkwo',
      speakerRole: 'Founder, Apex Logistics Ltd',
      date: 'July 5, 2026',
      duration: '38 min',
      description: 'Adaeze shares the unfiltered story of leaving a corporate job, bootstrapping Apex Logistics, and scaling to a ₦40M revenue business in five years.',
      tags: ['Entrepreneurship', 'Logistics', 'Inspiration'],
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=350&fit=crop&auto=format',
      featured: false,
    },
    {
      id: 3,
      type: 'panel' as const,
      title: 'Women in Tech — Breaking into a Male-Dominated Space',
      speaker: 'Blessing Obi · Ngozi Okafor · Funmilayo Adeyemi',
      speakerRole: 'GMR Tech & Leadership Members',
      date: 'June 28, 2026',
      duration: '1 hr 12 min',
      description: 'A candid panel discussion on navigating bias, building credibility, and thriving as a woman in Nigeria\'s technology sector.',
      tags: ['Tech', 'Women', 'Career'],
      thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=350&fit=crop&auto=format',
      featured: false,
    },
    {
      id: 4,
      type: 'lecture' as const,
      title: 'Understanding Nigeria\'s Land Use Act and Property Rights',
      speaker: 'Barr. Emeka Nwosu',
      speakerRole: 'Property Lawyer & GMR Class of \'10',
      date: 'June 21, 2026',
      duration: '47 min',
      description: 'A legal breakdown of what every Nigerian should know before buying, leasing, or inheriting land — and how to protect your investment.',
      tags: ['Law', 'Real Estate', 'Property'],
      thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=350&fit=crop&auto=format',
      featured: false,
    },
    {
      id: 5,
      type: 'talk' as const,
      title: 'Mental Health in High-Achieving Communities',
      speaker: 'Dr. Amaka Nwosu',
      speakerRole: 'Clinical Psychologist & GMR Welfare Officer',
      date: 'June 14, 2026',
      duration: '42 min',
      description: 'An honest conversation about burnout, imposter syndrome, and building emotional resilience — especially for ambitious professionals and entrepreneurs.',
      tags: ['Mental Health', 'Wellness', 'Productivity'],
      thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=350&fit=crop&auto=format',
      featured: false,
    },
    {
      id: 6,
      type: 'panel' as const,
      title: 'Diaspora & Homeland: Investing Back in Nigeria',
      speaker: 'Seun Oladipo · Tunde Fashola · Chidinma Eze',
      speakerRole: 'GMR-UK Chapter & Lagos Members',
      date: 'June 7, 2026',
      duration: '1 hr 5 min',
      description: 'Diaspora GMR members and homeland counterparts discuss the realities, risks, and rewards of cross-border investment and business partnerships.',
      tags: ['Diaspora', 'Investment', 'Nigeria'],
      thumbnail: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&h=350&fit=crop&auto=format',
      featured: false,
    },
    {
      id: 7,
      type: 'lecture' as const,
      title: 'Digital Marketing for Small Businesses — A Practical Guide',
      speaker: 'Toyin Adebayo',
      speakerRole: 'Founder, Zuri Naturals',
      date: 'May 31, 2026',
      duration: '50 min',
      description: 'Toyin walks through how she grew Zuri Naturals\' Instagram from 200 to 28,000 followers organically and converted that to real sales.',
      tags: ['Marketing', 'Social Media', 'Business'],
      thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=350&fit=crop&auto=format',
      featured: false,
    },
    {
      id: 8,
      type: 'talk' as const,
      title: 'Parenting in the 21st Century — Raising Purpose-Driven Children',
      speaker: 'Mrs. Funmilayo Adeyemi',
      speakerRole: 'GMR Vice President & Educator',
      date: 'May 24, 2026',
      duration: '36 min',
      description: 'A heartfelt and practical talk on instilling values, navigating social media influence, and raising children who know their identity.',
      tags: ['Parenting', 'Education', 'Family'],
      thumbnail: 'https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=600&h=350&fit=crop&auto=format',
      featured: false,
    },
  ]

  const typeLabel = { talk: 'Talk', lecture: 'Lecture', panel: 'Panel' }
  const typeColor = {
    talk: 'bg-emerald-100 text-emerald-700',
    lecture: 'bg-blue-100 text-blue-700',
    panel: 'bg-purple-100 text-purple-700',
  }

  const filtered = filter === 'all' ? talks : talks.filter(t => t.type === filter)
  const featured = talks.find(t => t.featured)!
  const rest = filtered.filter(t => !t.featured || filter !== 'all')

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 px-6 bg-[#1B4332] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1400&h=500&fit=crop&auto=format"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-[#C8973A] font-mono text-xs tracking-[0.4em] uppercase mb-4">GMR Knowledge Hub</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-700 text-white mb-5">Weekly Talks</h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto">
            Every week, a GMR member steps up to share knowledge — from finance to wellness, law to entrepreneurship. Watch, learn, and grow together.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="sticky top-16 z-30 bg-white border-b border-[#DDD5C4] px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          {(['all', 'talk', 'lecture', 'panel'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-all duration-150 ${filter === f ? 'bg-[#1B4332] text-white' : 'bg-[#F0EBE0] text-[#6B6355] hover:bg-[#E5DDD0]'
                }`}
            >
              {f === 'all' ? 'All Sessions' : typeLabel[f] + 's'}
            </button>
          ))}
          <span className="ml-auto text-[#6B6355] font-mono text-xs hidden sm:block">
            {filtered.length} session{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto space-y-10">

          {/* Featured talk */}
          {filter === 'all' && (
            <div className="group grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-[#DDD5C4] hover:border-[#1B4332] hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="relative aspect-video lg:aspect-auto overflow-hidden bg-[#F0EBE0]">
                <img
                  src={featured.thumbnail}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#1B4332]/80 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#C8973A] transition-colors duration-300">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#C8973A] text-white font-mono text-[10px] tracking-widest uppercase rounded-full">
                    Latest Upload
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-10 bg-white flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-2.5 py-1 font-mono text-[10px] rounded-full capitalize ${typeColor[featured.type]}`}>
                    {typeLabel[featured.type]}
                  </span>
                  <span className="text-[#6B6355] font-mono text-[10px]">{featured.date}</span>
                  <span className="text-[#6B6355] font-mono text-[10px]">· {featured.duration}</span>
                </div>
                <h2 className="font-serif text-2xl lg:text-3xl font-700 text-[#1B4332] mb-3 group-hover:text-[#C8973A] transition-colors leading-snug">
                  {featured.title}
                </h2>
                <p className="text-[#6B6355] text-sm leading-relaxed mb-5">{featured.description}</p>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-[#1B4332] flex items-center justify-center text-white text-xs font-serif font-700">
                    {featured.speaker[0]}
                  </div>
                  <div>
                    <div className="font-serif font-600 text-[#1B4332] text-sm">{featured.speaker}</div>
                    <div className="text-[#6B6355] font-mono text-[10px]">{featured.speakerRole}</div>
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {featured.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-[#F0EBE0] text-[#6B6355] font-mono text-[10px] rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Grid of remaining */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map(talk => (
              <div
                key={talk.id}
                className="group bg-white rounded-2xl border border-[#DDD5C4] overflow-hidden hover:border-[#1B4332] hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden bg-[#F0EBE0]">
                  <img
                    src={talk.thumbnail}
                    alt={talk.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-[#1B4332]/80 backdrop-blur-sm flex items-center justify-center">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 text-white font-mono text-[10px] rounded">
                    {talk.duration}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-0.5 font-mono text-[10px] rounded-full capitalize ${typeColor[talk.type]}`}>
                      {typeLabel[talk.type]}
                    </span>
                    <span className="text-[#6B6355] font-mono text-[10px]">{talk.date}</span>
                  </div>
                  <h3 className="font-serif font-600 text-[#1B4332] text-base leading-snug mb-2 group-hover:text-[#C8973A] transition-colors flex-1">
                    {talk.title}
                  </h3>
                  <p className="text-[#6B6355] text-xs leading-relaxed mb-4 line-clamp-2">{talk.description}</p>
                  <div className="flex items-center gap-2 mt-auto">
                    <div className="w-7 h-7 rounded-full bg-[#1B4332] flex items-center justify-center text-white text-[10px] font-serif font-700 shrink-0">
                      {talk.speaker[0]}
                    </div>
                    <div className="min-w-0">
                      <div className="font-serif font-600 text-[#1B4332] text-xs truncate">{talk.speaker.split('·')[0].trim()}</div>
                      <div className="text-[#6B6355] font-mono text-[9px] truncate">{talk.speakerRole}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit a talk CTA */}
      <section className="py-16 px-6 bg-[#F0EBE0]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#C8973A] font-mono text-xs tracking-widest uppercase mb-3">Share Your Knowledge</p>
          <h2 className="font-serif text-3xl font-700 text-[#1B4332] mb-4">
            Have something worth teaching?
          </h2>
          <p className="text-[#6B6355] leading-relaxed mb-8">
            Every GMR member is an expert in something. If you have a talk, lecture, or panel idea, submit it — our programming committee will schedule you for an upcoming session.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-7 py-3.5 bg-[#1B4332] text-white font-medium rounded-full hover:bg-[#15372A] transition-colors">
              Submit a Talk Proposal
            </button>
            <button className="px-7 py-3.5 border border-[#DDD5C4] text-[#1B4332] font-medium rounded-full hover:border-[#1B4332] transition-colors">
              Upload a Recording
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

// ─── GALLERY PAGE ──────────────────────────────────────────────────────────────
function GalleryPage() {
  const photos = [
    { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop&auto=format', caption: 'Annual Reunion 2025' },
    { src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=700&fit=crop&auto=format', caption: 'Skills Forward Graduation Ceremony' },
    { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop&auto=format', caption: 'Business Networking Fair 2025' },
    { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=450&fit=crop&auto=format', caption: 'Empowerment Workshop Lagos' },
    { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=450&fit=crop&auto=format', caption: 'Youth Leadership Summit' },
    { src: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600&h=600&fit=crop&auto=format', caption: 'Thanksgiving Dinner 2024' },
    { src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop&auto=format', caption: 'Family Fun Day 2025' },
    { src: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&h=700&fit=crop&auto=format', caption: 'Executive Council Inauguration' },
  ]

  return (
    <div className="pt-20">
      <section className="py-24 px-6 bg-[#FAF8F4] border-b border-[#DDD5C4]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C8973A] font-mono text-xs tracking-[0.4em] uppercase mb-4">Memories</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-700 text-[#1B4332] mb-5">Gallery</h1>
          <p className="text-[#6B6355] text-lg max-w-xl mx-auto">
            Moments captured across our events, programs, and gatherings. Every photo tells our shared story.
          </p>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="break-inside-avoid group relative overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/60 transition-all duration-300 flex items-end">
                <p className="text-white text-xs font-medium p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <footer className="bg-[#138C32] text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <GmrLogo size={100} light />
            <p className="text-white/60 text-sm leading-relaxed mt-4">
              Great Minds Reunited — the official alumni association of our beloved secondary school.
            </p>
            <div className="flex gap-3 mt-5">
              {['Facebook', 'Instagram', 'Twitter', 'WhatsApp'].map(s => (
                <button
                  key={s}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C8973A] transition-colors flex items-center justify-center text-xs"
                  aria-label={s}
                >
                  {s[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-mono text-xs tracking-widest text-[#e4e406] uppercase mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              {navItems.map(n => (
                <li key={n.id}>
                  <button
                    onClick={() => onNav(n.id)}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-mono text-xs tracking-widest text-[#e4e406] uppercase mb-4">Programs</h4>
            <ul className="space-y-2.5 text-white/60 text-sm">
              {['Skills Forward', 'Entrepreneurship Academy', 'Leadership Pipeline', 'Financial Literacy', 'Mentorship Network'].map(p => (
                <li key={p}><button onClick={() => onNav('empowerment')} className="hover:text-white transition-colors">{p}</button></li>
              ))}
              <li className="pt-1 border-t border-white/10 mt-1">
                <button onClick={() => onNav('talks')} className="hover:text-white transition-colors">Weekly Talks</button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono text-xs tracking-widest text-[#e4e406] uppercase mb-4">Contact</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li className="flex gap-2"><span className="shrink-0">📧</span> info@greatmindsreunited.org</li>
              <li className="flex gap-2"><span className="shrink-0">📞</span> +234 801 234 5678</li>
              <li className="flex gap-2"><span className="shrink-0">📍</span> Lagos · Abuja · Port Harcourt</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-xs font-mono">
          <span>© 2026 Great Minds Reunited (GMR). All rights reserved.</span>
          <div className="flex gap-6">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Use</button>
            <button className="hover:text-white transition-colors">Constitution</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>('home')

  const handleNav = (p: Page) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col">
      <Nav current={page} onNav={handleNav} />
      <main className="flex-1">
        {page === 'home' && <HomePage onNav={handleNav} />}
        {page === 'about' && <AboutPage />}
        {page === 'empowerment' && <EmpowermentPage />}
        {page === 'businesses' && <BusinessesPage />}
        {page === 'talks' && <TalksPage />}
        {page === 'gallery' && <GalleryPage />}
      </main>
      <Footer onNav={handleNav} />
    </div>
  )
}
