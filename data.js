
const SITE = {

  // ── META ──────────────────────────────────────────────────
  name:         "Neel Kolhe",
  footer:       "🄯. Images used on the website are in the public domain, attempts at attributions have been made when under creative commons, please get in touch if I missed something. Assume stuff in the body of this site to be CC BY if made by me. ",
  headerImage:  "assets/header.png",
  profilePhoto: "assets/profile.jpg",

  // ── PROFILE LINKS (shown on Home & Publications) ──────────
  profileLinks: [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=uNi-v5sAAAAJ&hl=en" },
    { label: "ORCID",          url: "https://orcid.org/0000-0003-3528-9863" },
    { label: "INSPIRE-HEP",    url: "https://inspirehep.net/authors/1881755" },
    //{ label: "arXiv",          url: "https://arxiv.org" },
  ],

  // ── SOCIAL LINKS (shown on Contact) ───────────────────────
  socialLinks: [
    { label: "Twitter",   url: "https://twitter.com/neel_kolhe" },
    { label: "Instagram", url: "https://www.instagram.com/neel.observes/" },
    //{ label: "GitHub",    url: "https://github.com/yourusername" },
    //{ label: "LinkedIn",  url: "https://linkedin.com/in/yourprofile" },
  ],

  // ══════════════════════════════════════════════════════════
  //  PAGES 
  // ══════════════════════════════════════════════════════════
  pages: [

    // ── HOME ────────────────────────────────────────────────
    {
      id:    "home",
      label: "Home",
      sidebar: {
        left:  "assets/sibe_bar_flower.jpg",
        right: "assets/sky4.jpg",
      },
      content: {
        type: "home",

        // bio
        bio: `
I recently finished my PhD at the **Paris Observatory**. (Actively looking for post doc opportunities!) My current work focuses on the
dynamics of **Dwarf Irregular galaxies** using state-of-the-art 21 cm Radio observations
and N-body hydrodynamical simulations. I study internal gas structures inside isolated
irregulars and how they interact with the intergalactic medium (IGM) they are embedded in. 
My thesis focuses on a novel mechanism where gas rich disks can be off centered in isolated dark matter halos by
ram pressure interactions with very sparse ionised media leading to quasi-equilibrium dynamics. 

In the past I have contributed to observational and theoretical studies in the field of detecting
low frequency gravitational waves using pulsar timing with the Indian Pulsar Timing Array collboration. Our work included studies which showed the
first evidence towards the detection of a gravitational wave background. 

Whenever I get the time, I also work on developing pedagogocal tools and physics experiments which make teaching the subject more fun.

I deeply believe in taking scientists' responsibility of taking science as is out of observatories, labs and abstractions to the people 
in the communities we serve and who fund us, not just for the sake of communication but as a means of social transformation and active dialogue
between socieites and science, as science itself is a deeply human and social endeavour.    

Playing around and interacting with objects, data, and concepts accross fields brings me great joy, and I enjoy taking thing apart and working on playful
systems to get to know people to learn with and from them. If you think you'd want to work on a scientific, writing or art project together; big or small, seemingly insignicant or mission critical,
get in touch! 

---



        `,
      },
    },



    {
  id:    "research",              // change this if you duplicate the page
  label: "Research",             // this is what shows in the menu

  //  decorative side images
  sidebar: {
        left:  "assets/sibe_bar_flower.jpg",
        right: "assets/sky4.jpg",
  },

  content: {
    type: "markdown",   


    body: `

## Research Overview

*This page contains a overview of my science work, for a full list of research publications, please check the next page*

##  Dynamics of Dwarf Irregular Galaxies (Primary Current work)

#### Gas dynamics in galaxies and it's relationship to gas on cosmological scales

Dwarf Irregulars have long been known to have asymmetric kinematics, gas distributions
offset from stellar structures, distinct dichotomies in their population — some being
extremely gas rich and others not at all. My thesis work aims to push towards understanding
the origins of these properties.

Dwarf irregulars are the most common galaxy type in the universe, and their progenitors
are considered to be the building blocks in the hierarchical merger growth and evolution of
larger galaxies, and yet their dynamics is poorly understood. Isolated irregulars are often
used to test various ideas spanning many subfields, including dark matter studies. Therefore
a rigorous understanding of their dynamics is crucial.

There is emerging evidence that even a low density intergalactic medium can perturb the outskirts of these galaxies,
we are attempting to study the complexities of this interaction, and use these interactions as a probe into the properties
of the IGM itself in an independent manner.

## Pulsar Timing Arrays and Gravitational Waves (Past work)

Quite like how electromagnetic radiation accross its spectrum is used to understand underlying physical processes of their sources,
gravitation radiation from astrophysical systems can be used in a similar manner. Most famously, the high frequency end of the gravitational wave spectrum
is detected by the LIGO-VIRGO-KAGRA collaboration which 



## Other Science!
#### "Cantennae" and 
#### VSRP
`,
  },
},



    

    // ── PUBLICATIONS ──
    {
      id:    "publications",
      label: "Science Publications",
      sidebar: {
        left:  "assets/raven_vas.jpg",
        right: "assets/sky5.jpg",
      },
      content: {
        type: "publications",

        selected: [
          {
            title:   "WLM: Dynamics of an isolated dwarf irregular galaxy under ram pressure in the Local Group",
            authors: "Kolhe, N., Hammer, F.,  Yang, Y., Namumba B, Laurent Chemin, Philippe Amram, Roger Ianjamasimanana, Claude Carignan",
            venue:   "Astronomy & Astrophysics, 707, A309 (2026)",
            url:     "https://doi.org/10.1051/0004-6361/202557380",
          },
             {
             title:   "Ram-pressure signatures in the dwarf irregular galaxy SextansB revealed by deep MeerKAT HI observations",
             authors: "Namumba, B., Kolhe, N., Hammer, F, Yang, Y., et al.",
             venue:   "Astronomy & Astrophysics, 2026",
             url:     "https://scixplorer.org/abs/2026A%26A...712A..27N/abstract?fromADS=true&ads_compat=1",
          },
          
          
          {
            title:   "The second data release from the European Pulsar Timing Array III. Search for gravitational wave signals",
            authors: "European Pulsar Timing Array Collaboration, Indian Pulsar Timing Array Collaboration",
            venue:   "Astronomy & Astrophysics, 678, A50 (2023)",
            url:     null,
          },

          {
              title:   "A novel cantenna based demonstration of frustrated total internal reflection as an analog for quantum tunnelling",
              authors: "Kolhe, N. and Shetty, S.",
              venue:   "Physics Education, 2023",
              url:     "https://ui.adsabs.harvard.edu/abs/2023PhyEd..58b5011K",
          },

          
        ],

        all: [
   {
    title:   "WLM: Dynamics of an isolated dwarf irregular galaxy under ram pressure in the Local Group",
    authors: "Kolhe, N., Hammer, F., Yang, Y., et al.",
    venue:   "Astronomy & Astrophysics, 2026",
    url:     "https://ui.adsabs.harvard.edu/abs/2026A&A...707A.309K",
  },

   {
    title:   "Ram-pressure signatures in the dwarf irregular galaxy SextansB revealed by deep MeerKAT HI observations",
    authors: "Namumba, B., Kolhe, N., Hammer, F, Yang, Y., et al.",
    venue:   "Astronomy & Astrophysics, 2026",
    url:     "https://scixplorer.org/abs/2026A%26A...712A..27N/abstract?fromADS=true&ads_compat=1",
  },
          
  {
    title:   "The second data release from the European Pulsar Timing Array. V. Search for continuous gravitational wave signals",
    authors: "EPTA Collaboration, InPTA Collaboration, Antoniadis, J., et al. (including Kolhe, N.)",
    venue:   "Astronomy & Astrophysics, 2024",
    url:     "https://ui.adsabs.harvard.edu/abs/2024A&A...690A.118E",
  },
  {
    title:   "Comparing Recent Pulsar Timing Array Results on the Nanohertz Stochastic Gravitational-wave Background",
    authors: "Agazie, G., Antoniadis, J., Anumarlapudi, A., et al. (including Kolhe, N.)",
    venue:   "The Astrophysical Journal, 2024",
    url:     "https://ui.adsabs.harvard.edu/abs/2024ApJ...966..105A",
  },
  {
    title:   "The second data release from the European Pulsar Timing Array. IV. Implications for massive black holes, dark matter, and the early Universe",
    authors: "EPTA Collaboration, InPTA Collaboration, Antoniadis, J., et al. (including Kolhe, N.)",
    venue:   "Astronomy & Astrophysics, 2024",
    url:     "https://ui.adsabs.harvard.edu/abs/2024A&A...685A..94E",
  },
  {
    title:   "Multiband extension of the wideband timing technique",
    authors: "Paladi, A. K., Dwivedi, C., Rana, P., et al. (including Kolhe, N.)",
    venue:   "Monthly Notices of the Royal Astronomical Society, 2024",
    url:     "https://ui.adsabs.harvard.edu/abs/2024MNRAS.527..213P",
  },
  {
    title:   "The second data release from the European Pulsar Timing Array. III. Search for gravitational wave signals",
    authors: "EPTA Collaboration, InPTA Collaboration, Antoniadis, J., et al. (including Kolhe, N.)",
    venue:   "Astronomy & Astrophysics, 2023",
    url:     "https://ui.adsabs.harvard.edu/abs/2023A&A...678A..50E",
  },
  {
    title:   "The second data release from the European Pulsar Timing Array. II. Customised pulsar noise models",
    authors: "EPTA Collaboration, InPTA Collaboration, Antoniadis, J., et al. (including Kolhe, N.)",
    venue:   "Astronomy & Astrophysics, 2023",
    url:     "https://ui.adsabs.harvard.edu/abs/2023A&A...678A..49E",
  },
  {
    title:   "Noise analysis of the Indian Pulsar Timing Array data release I",
    authors: "Srivastava, A., Desai, S., Kolhe, N., et al.",
    venue:   "Physical Review D, 2023",
    url:     "https://ui.adsabs.harvard.edu/abs/2023PhRvD.108b3008S",
  },
  {
    title:   "Gravitational waves from black-hole encounters: Prospects for ground and galaxy-based observatories",
    authors: "Dandapat, S., Ebersold, M., Susobhanan, A., et al. (including Kolhe, N.)",
    venue:   "Physical Review D, 2023",
    url:     "https://ui.adsabs.harvard.edu/abs/2023PhRvD.108b4013D",
  },
  {
    title:   "A novel cantenna based demonstration of frustrated total internal reflection as an analog for quantum tunnelling",
    authors: "Kolhe, N. and Shetty, S.",
    venue:   "Physics Education, 2023",
    url:     "https://ui.adsabs.harvard.edu/abs/2023PhyEd..58b5011K",
  },
  {
    title:   "Nanohertz gravitational wave astronomy during SKA era: An InPTA perspective",
    authors: "Joshi, B. C., Gopakumar, A., Pandian, A., et al. (including Kolhe, N.)",
    venue:   "Journal of Astrophysics and Astronomy, 2022",
    url:     "https://ui.adsabs.harvard.edu/abs/2022JApA...43...98J",
  },
  {
    title:   "The Indian Pulsar Timing Array: First data release",
    authors: "Tarafdar, P., Nobleson, K., Rana, P., et al. (including Kolhe, N.)",
    venue:   "Publications of the Astronomical Society of Australia, 2022",
    url:     "https://ui.adsabs.harvard.edu/abs/2022PASA...39...53T",
  },
  {
    title:   "Low-frequency wideband timing of InPTA pulsars observed with the uGMRT",
    authors: "Nobleson, K., Agarwal, N., Girgaonkar, R., et al. (including Kolhe, N.)",
    venue:   "Monthly Notices of the Royal Astronomical Society, 2022",
    url:     "https://ui.adsabs.harvard.edu/abs/2022MNRAS.512.1234N",
  },
  {
    title:   "Evidence for profile changes in PSR J1713+0747 using the uGMRT",
    authors: "Singha, J., Surnis, M. P., Joshi, B. C., et al. (including Kolhe, N.)",
    venue:   "Monthly Notices of the Royal Astronomical Society, 2021",
    url:     "https://ui.adsabs.harvard.edu/abs/2021MNRAS.507L..57S",
  }
        ],
      },
    },

    // ── WRITINGS ───
    {
      id:    "writings",
      label: "Other Writings",
      sidebar: {
        left:  "assets/collage1.jpg",
        right: "assets/sibe_bar_flower2.jpg",
      },
      content: {
        type: "writings",
        items: [
          {
            title:   "Astrobites author page",
            date:    "January 2026 onwards",
            venue:   "Astrobites",
            // text supports Markdown — **bold**, *italic*, - lists, links, etc.
            text:    `From January 2026 I became a part of the regular cohort of writers for astrobites, where I will be submitting a paper summary or commentary on issues pertaining to astronomy once every ~4-6 weeks.`,
            url:     "https://astrobites.org/author/nkolhe/",
          },
          
          {
            title:   "Near-Miss Collisions with Starlink Satellites Are a Wake-Up Call for the Space Sector",
            date:    "March 2025",
            venue:   "The Wire",
            // text supports Markdown — **bold**, *italic*, - lists, links, etc.
            text:    `With more satellite constellations soon to be in orbit, there needs to be a
global dialogue about the unintended consequences of orbit crowding,
light pollution and space debris. There is very little discussion aboout how this affects current and future astronomical observatories in India.`,
            url:     "https://thewire.in/space/near-miss-collisions-with-starlink-satellites-are-a-wake-up-call-for-the-space-sector",
          },
          {
            title:   "What Are the Alternatives to MCQs for PhD Admissions?",
            date:    "April 2024",
            venue:   "The Wire",
            text:    `With a steady centralising drift towards all postgrad admissions in India through single channels of entry, institutions loose
            academic autonomy. This article discusses the concerns surrounding the issue, and offers alternative structures to PhD admissions, all with their own flaws, but alternatives nevertheless.`,
            url:     "https://thewire.in/education/what-are-the-alternatives-to-mcqs-for-phd-admissions",
          },

        ],
      },
    },

    // ── TALKS / OUTREACH ──
    {
      id:    "outreach",
      label: "Public Talks & appearances",
      sidebar: {
        left:  "assets/sput.jpg",
        right: "assets/sput2.jpg",
      },
      content: {
        type: "outreach",
        items: [
          {
            title:     "The Life and Times of Carl Sagan - Panelist",
            image:     "assets/outreach1.jpg",
            // text supports Markdown
            text:      `A Discussion about Carl Sagan, his science, approach to humanism, the voyager probes and much more.`,
            linkLabel: "Watch here",
            url:       "https://drive.google.com/file/d/1vo0xl53EBe0jTJwUXtA7UvkEbpyQfARg/view?usp=sharing",
          },
          {
            title:     "Open Science and Scihub in developing countries - Panelist",
            image:     "assets/outreach2.jpg",
            text:      `Interactive workshop for high school students introducing the basics
of galaxy dynamics. Participants engaged in hands-on activities and
discussions about careers in science.`,
            linkLabel: "Listen here →",
            url:       "https://www.youtube.com/watch?v=wtFCx1-sgoc&t=616s",
          },
          {
            title:     "Detecting Gravitation Waves using Pulsars - Podcast",
            image:     "assets/outreach3.jpg",
            text:      `A discussion about the science and the art of pulsar timing and how pulsars are used to detect gravitational waves from supermassive binary black holes. `,
            linkLabel: "Listen here →",
            url:       "https://www.youtube.com/watch?v=5GHCe7SZSHk&t=1732s",
          },
          {
            title:     "The Gaseous weave: a warm, glowing tale of invisible gas - Astronomy on Tap - Paris",
            image:     "assets/outreach4.jpg",
            text:      ``,
            linkLabel: "Watch here. (poor audio, sorry!)",
            url:       "https://www.youtube.com/watch?v=CwXrs7lOpT4&t=1825s",
          },
        ],
      },
    },

    // ── CV ─
    {
      id:    "cv",
      label: "CV",
      sidebar: {
        left:  "assets/sky2.jpg",
        right: "assets/astro2.jpg",
      },
      content: {
        type:    "cv",
        pdfPath: "assets/CV_Neel_2026_PD.pdf",
      },
    },

    // ── CONTACT ──
    {
      id:    "contact",
      label: "Contact",
      sidebar: {
        left:  "assets/Haeckel_jelly.jpg",
        right: "assets/jelly2.jpg",
      },
      content: {
        type:  "contact",
        email: "kolhe.sci@gmail.com",
        address: [
          "Room 4, Building 12-Copernicus,",
          "Observatoire de Paris,",
          "Place Jules Janssen, 92195 Meudon,",
          "France",
        ],
        note: "(I can also be found in my home city of Mumbai on random occasions!)",
      },
    },

  ], // end pages
};
