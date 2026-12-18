export const CONTACT_EMAIL = 'bpieckrafale@hotmail.com'

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Network', href: '#latest' },
  { label: 'Malware', href: '#latest' },
  { label: 'CTF', href: '#latest' },
  { label: 'Blogs', href: '#latest' },
]

export const SUBTITLE =
  'Network & Systems // Security Research, Malware Analysis & CTF Writeups'

export const BIO =
  "Network engineer who spends the rest of his time taking things apart. I run and troubleshoot the infrastructure side of things, then go home and reverse malware, play CTFs, and hunt for bugs in web apps. Both jobs come down to one question: how does this actually work, and where does it break."

export const MARQUEE = [
  'NETWORK & SYSTEMS',
  'MALWARE ANALYSIS',
  'WINDOWS INTERNALS',
  'REVERSE ENGINEERING',
  'CTF WRITEUPS',
  'HYPERVISOR EVASION',
]

export const HERO_META_LEFT = ['0x00 // NETWORK & SECURITY', 'MALWARE ANALYSIS', 'KVM HYPERVISOR EVASION']

export const PROJECTS = [
  {
    index: '01',
    name: 'ASAR-SCOPE',
    kind: 'Electron / ASAR Tooling',
    year: '2026',
    description:
      'Maps what a packaged Electron app really ships. Walks the app.asar index and rebuilds the bundled tree, then surfaces the parts that matter: runtime eval, shell invocations, oversized base64 blobs and hard-coded endpoints. A build-to-build diff shows exactly what moved between two releases, and an exit-code gate lets CI flag the interesting change before it ships.',
    tags: ['TypeScript', 'Electron', 'ASAR', 'Static Analysis'],
    href: 'https://github.com/Jpiecks/asar-scope',
  },
  {
    index: '02',
    name: 'VOIDWALKER',
    kind: 'Hypervisor Orchestration',
    year: '2026',
    description:
      "Python-based orchestration tool transforming detectable KVM virtual machines into 'Bare Metal' decoys. Manipulates the hypervisor's hardware abstraction layer to bypass advanced anti-VM evasion techniques used by malware authors.",
    tags: ['Python', 'KVM', 'Hypervisor', 'Anti-VM'],
    href: 'https://github.com/Jpiecks/voidwalker',
  },
]

// Live writeups on the published research archive.
const ARCHIVE = 'https://jpiecks.github.io/Jpieck.s/'

export const POSTS = [
  {
    date: '2026-04-29',
    title: 'MT7902: A Complete WiFi & Bluetooth Guide for Arch and Fedora',
    summary:
      'If you have a laptop (mine is Asus Vivobook go 15) with the MediaTek MT7902 network card, you already know the struggle for its driver support...',
    tag: 'LINUX',
    href: `${ARCHIVE}blogs/2026-04-29-mt7902_installation_guide.html`,
  },
  {
    date: '2026-04-23',
    title: 'RustyWater: Reverse Engineering MuddyWater\u2019s Rust Toolkit',
    summary:
      'The MuddyWater attacks are primarily against Middle Eastern nations... targets in India and the USA...',
    tag: 'MALWARE',
    href: `${ARCHIVE}malware-analysis/2026-04-23-rustywater.html`,
  },
  {
    date: '2026-03-04',
    title: 'AppDomain Hijacking: Analyzing a LNK malware',
    summary:
      'Windows shortcut files use the .lnk file extension and function as a virtual link...',
    tag: 'WINDOWS',
    href: `${ARCHIVE}malware-analysis/2026-03-04-lnk_malware.html`,
  },
  {
    date: '2026-02-14',
    title: "Operation Ghazwa: Disecting APT36's RAT",
    summary:
      'Operation C-Major aka: APT36, C-Major, COPPER FIELDSTONE, Transparent Tribe...',
    tag: 'APT',
    href: `${ARCHIVE}malware-analysis/2026-02-14-apt36.html`,
  },
  {
    date: '2026-02-09',
    title: "Analysis of GonePostal: APT28\u2019s Custom VBA Backdoor for Microsoft Outlook",
    summary: 'KTA007, also known as Fancy Bear, APT28, and Pawn Storm...',
    tag: 'APT',
    href: `${ARCHIVE}malware-analysis/2026-02-09-gonepostal.html`,
  },
  {
    date: '2026-02-01',
    title: 'AndroRAT Android Malware Analysis',
    summary:
      'Remote administration tool developed in Java Android for the client side and Java/Swing for the Server...',
    tag: 'ANDROID',
    href: `${ARCHIVE}malware-analysis/2026-02-01-androrat.html`,
  },
]
