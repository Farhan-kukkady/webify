# Founders & Personal Identity Backup Archive

> Archived on: 2026-12-06
> Purpose: Safe backup of founder bios, photos, story text, and personal contact blocks removed from the live Webify & Co website so they can be restored anytime.

---

## 1. Archived Photos Location

All personal headshot files previously in `client/src/assets/images/` have been moved to:
`docs/founder-photos-backup/`

Files:
- `farhan-crop.jpeg`
- `team-farhan.jpeg`
- `team-farhan.jpg`
- `team-farhan.png`
- `sahil-crop.jpeg`
- `team-ibrahim.jpeg`
- `team-ibrahim.jpg`
- `team-ibrahim.png`

---

## 2. Original `about.component.ts` Story & Founders Data

```ts
  readonly storyParagraphs = [
    {
      title: 'Built on Friendship & Shared Passion',
      text: 'Webify & Co began not in a corporate boardroom, but with two longtime friends who shared an obsession for exceptional digital craft. Farhan loved the logic of code and high-performance engineering; Ibrahim lived for compelling brand aesthetics and growth marketing. Together, we saw countless businesses struggling with clunky, outdated websites and disconnected social media that failed to convert visitors into customers.',
    },
    {
      title: 'Our Mission: Build. Brand. Grow.',
      text: 'We decided to combine our strengths and build the agency we wished existed: one with zero fluff, rapid execution, transparent fixed pricing, and uncompromising quality. From our first client project to delivering over 50+ successful launches worldwide, our dedication has never wavered — we build websites that truly grow businesses.',
    },
  ];

  readonly founders: TeamMember[] = [
    {
      name: 'Farhan Kukkady',
      role: 'Co-Founder & CEO',
      title: 'Technology, Website Development, Business Strategy & Client Solutions',
      description: 'Leads engineering, architecture, and technology execution at Webify & Co. Obsessed with lightning-fast performance, rock-solid code, and digital experiences that drive measurable business growth.',
      skills: ['Full-Stack Development', 'System Architecture', 'SEO Engineering', 'Client Strategy'],
      image: 'assets/images/team-farhan.jpg',
      accent: 'from-blue-500/20 to-electric-500/30',
      badge: 'Engineering & Strategy',
      socials: {
        linkedin: 'https://www.linkedin.com/in/farhan-kukkady/',
        email: 'mailto:farhan@webifyco.com',
      },
    },
    {
      name: 'Ibrahim Sahil',
      role: 'Co-Founder & CMO',
      title: 'Social Media Marketing, Branding, Creative Direction & Marketing Strategy',
      description: 'Heads creative direction, brand identity, and social media growth strategies. Passionate about crafting unforgettable visual stories that captivate audiences and turn followers into loyal clients.',
      skills: ['Creative Direction', 'Social Media Growth', 'Brand Identity', 'Conversion Copywriting'],
      image: 'assets/images/team-ibrahim.jpg',
      accent: 'from-purple-500/20 to-cyan-500/30',
      badge: 'Brand & Marketing',
      socials: {
        linkedin: 'https://www.linkedin.com/in/ibrahim-sahil/',
        email: 'mailto:ibrahimsahil@webifyco.com',
      },
    },
  ];
```

---

## 3. Original `about.component.html` Header & Founders Grid

### Header:
```html
    <!-- Header -->
    <div class="text-center mb-16 reveal">
      <span class="section-label">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
        Our Story & Leadership
      </span>
      <h2 class="text-display-lg font-heading text-white mb-4">
        Two Friends. One Mission. <br class="hidden sm:inline" />
        <span class="gradient-text">Build. Brand. Grow.</span>
      </h2>
      <p class="text-slate-400 text-lg max-w-2xl mx-auto">
        Meet the founders behind Webify & Co — dedicated to building high-converting websites and scaling digital brands.
      </p>
    </div>
```

### Founders Grid:
```html
    <!-- Founders Grid -->
    <div class="grid md:grid-cols-2 gap-8">
      @for (founder of founders; track founder.name; let i = $index) {
        <div
          class="card group relative flex flex-col justify-between overflow-hidden hover:border-electric-500/40 transition-all duration-300 reveal"
          [style.transition-delay]="(i * 120) + 'ms'"
          [id]="'founder-' + (i === 0 ? 'farhan' : 'sahil')"
        >
          <!-- Top subtle glow -->
          <div class="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br {{ founder.accent }} rounded-full blur-2xl pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity"></div>

          <div>
            <!-- Header: Photo & Role -->
            <div class="flex items-start gap-5 sm:gap-6 mb-6">
              <!-- Avatar -->
              <div class="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-navy-800 border-2 border-electric-500/30 group-hover:border-electric-400 transition-colors flex-shrink-0 shadow-xl ring-1 ring-white/10">
                <img
                  [src]="founder.image"
                  [alt]="founder.name"
                  class="w-full h-full object-cover object-top"
                  (error)="founder.image = 'assets/images/portfolio-startup.png'"
                />
              </div>

              <!-- Name & Titles -->
              <div class="flex-1">
                <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-electric-500/10 border border-electric-500/20 text-electric-300 mb-1.5">
                  {{ founder.badge }}
                </span>
                <h3 class="text-2xl font-bold text-white font-heading group-hover:text-electric-300 transition-colors">
                  {{ founder.name }}
                </h3>
                <p class="text-sm font-semibold text-electric-400 mb-1">{{ founder.role }}</p>
                <p class="text-xs text-slate-400 leading-relaxed">{{ founder.title }}</p>
              </div>
            </div>

            <!-- Bio -->
            <p class="text-slate-300 text-sm leading-relaxed mb-6">
              {{ founder.description }}
            </p>

            <!-- Skill Tags -->
            <div class="flex flex-wrap gap-1.5 mb-6">
              @for (skill of founder.skills; track skill) {
                <span class="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-slate-300 font-medium">
                  {{ skill }}
                </span>
              }
            </div>
          </div>

          <!-- Footer / Social -->
          <div class="pt-4 border-t border-white/5 flex items-center justify-between">
            <span class="text-xs text-slate-400 font-medium">Connect with {{ founder.name.split(' ')[0] }}</span>
            <div class="flex items-center gap-2">
              @if (founder.socials.linkedin) {
                <a
                  [href]="founder.socials.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  [attr.aria-label]="founder.name + ' on LinkedIn'"
                  class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-electric-500/40 hover:bg-electric-500/10 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
              }
              @if (founder.socials.email) {
                <a
                  [href]="founder.socials.email"
                  [attr.aria-label]="'Email ' + founder.name"
                  class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-electric-500/40 hover:bg-electric-500/10 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </a>
              }
            </div>
          </div>
        </div>
      }
    </div>
```

---

## 4. Original Personal References on Other Pages

### `contact-page.component.html`:
- Line 31: `Whether you're commissioning a Webify Signature website, scaling your company's online presence, or need verified document attestation — Farhan & Ibrahim are ready to make it happen.`
- Line 129 (Success Alert): `Thank you for reaching out! Farhan or Ibrahim will review your project details and get back to you within 24 hours.`
- Direct Founder Access card:
```html
          <div class="flex items-start gap-3.5 pt-3 border-t border-white/5">
            <div class="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <div class="space-y-2 flex-1">
              <p class="text-xs text-slate-400 uppercase font-mono">Direct Founder Access</p>
              <div class="space-y-2">
                <div class="flex items-center justify-between gap-2 text-xs flex-wrap">
                  <span class="text-white font-semibold">Farhan Kukkady</span>
                  <div class="flex items-center gap-2">
                    <a href="mailto:farhan&#64;webifyco.com" class="text-slate-400 hover:text-electric-400 transition-colors font-mono">farhan&#64;webifyco.com</a>
                    <a href="https://www.linkedin.com/in/farhan-kukkady/" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-electric-400" aria-label="Farhan LinkedIn">
                      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.67 1.67 0 1 0 0 3.34 1.67 1.67 0 0 0 0-3.34Z"/></svg>
                    </a>
                  </div>
                </div>
                <div class="flex items-center justify-between gap-2 text-xs flex-wrap">
                  <span class="text-white font-semibold">Ibrahim Sahil</span>
                  <div class="flex items-center gap-2">
                    <a href="mailto:ibrahimsahil&#64;webifyco.com" class="text-slate-400 hover:text-electric-400 transition-colors font-mono">ibrahimsahil&#64;webifyco.com</a>
                    <a href="https://www.linkedin.com/in/ibrahim-sahil/" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-electric-400" aria-label="Ibrahim Sahil LinkedIn">
                      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.67 1.67 0 1 0 0 3.34 1.67 1.67 0 0 0 0-3.34Z"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
```

### `footer.component.html`:
- Line 25: `We build websites that grow businesses and create unforgettable digital experiences. Handcrafted by Farhan & Ibrahim.`

### `pricing-page.component.html`:
- Line 49: `Farhan & Ibrahim will review your goals and put together a clear project roadmap with rapid delivery.`

### `portfolio.component.html`:
- Line 205: `Start Your Project With Farhan & Ibrahim`

### `signature-page.component.html`:
- Line 326: `Send us your story, your photos, and your milestone memories. Farhan & Ibrahim will personally curate and build your private tribute website.`
- Line 349: `https://wa.me/916361861352?text=Hi%20Farhan%20%26%20Ibrahim%2C%20I%27d%20like%20to%20discuss%20a%20Webify%20Signature%20site!`
