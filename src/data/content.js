// All site copy lives here.
// PLACEHOLDER CONTENT: the brand, clients, numbers, quotes, prices and contact
// details are invented. Replace them with real ones before publishing.

export const brand = {
  name: 'Loudmark',
  email: 'hello@loudmark.example',
  phone: '+1 (555) 014-2298',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Contact', to: '/contact' },
]

export const socials = ['Instagram', 'LinkedIn', 'YouTube', 'Behance']

export const services = [
  {
    id: 'seo',
    title: 'Search & SEO',
    short: 'Own the questions your buyers are already asking.',
    long: 'Technical fixes, content that earns links and a keyword map tied to revenue, not vanity traffic.',
    points: ['Technical SEO audits', 'Content strategy', 'Digital PR & links', 'Local search'],
    image: '/images/analytics-laptop.webp',
    color: 'bg-lime text-ink',
  },
  {
    id: 'paid',
    title: 'Paid Media',
    short: 'Ads that pay for themselves, then pay for the next ones.',
    long: 'Search, social and video campaigns run as a weekly testing loop, with budget moving to whatever is winning.',
    points: ['Search & shopping ads', 'Paid social', 'Video & display', 'Attribution setup'],
    image: '/images/dashboard.webp',
    color: 'bg-violet text-paper',
  },
  {
    id: 'social',
    title: 'Social & Content',
    short: 'Make the feed stop, then make it remember you.',
    long: 'Platform-native short video, creator partnerships and a calendar your community actually looks forward to.',
    points: ['Content calendars', 'Short-form video', 'Creator partnerships', 'Community care'],
    image: '/images/workshop.webp',
    color: 'bg-coral text-ink',
  },
  {
    id: 'brand',
    title: 'Brand & Creative',
    short: 'A look and a voice nobody mistakes for the competitor.',
    long: 'Positioning, identity and campaign concepts that give every channel the same unmistakable signal.',
    points: ['Positioning', 'Visual identity', 'Campaign concepts', 'Copywriting'],
    image: '/images/planning.webp',
    color: 'bg-paper text-ink',
  },
  {
    id: 'web',
    title: 'Web & Conversion',
    short: 'Turn more of the visitors you already have into customers.',
    long: 'Landing pages and storefronts built for speed, then improved with research and honest A/B tests.',
    points: ['Landing pages', 'UX research', 'A/B testing', 'Email & lifecycle flows'],
    image: '/images/overhead-desk.webp',
    color: 'bg-ink-2 text-paper',
  },
]

export const stats = [
  { value: 120, suffix: '+', label: 'Brands scaled' },
  { value: 48, prefix: '$', suffix: 'M', label: 'Ad spend managed' },
  { value: 3.6, decimals: 1, suffix: '×', label: 'Average return on ad spend' },
  { value: 94, suffix: '%', label: 'Clients who stay past year one' },
]

export const goals = [
  {
    id: 'awareness',
    label: 'Get noticed',
    headline: 'Reach the right people, repeatedly.',
    text: 'Short video, creators and connected TV, measured with brand-lift studies instead of guesswork.',
    mix: ['Paid social', 'Creators', 'Video'],
    metric: { sign: '+', value: 212, suffix: '%', label: 'branded searches' },
    bars: [22, 30, 28, 46, 52, 68, 74, 96],
  },
  {
    id: 'leads',
    label: 'Win leads',
    headline: 'Fill the pipeline with buyers, not browsers.',
    text: 'High-intent search, gated tools and nurture flows that hand sales a warm conversation.',
    mix: ['Search ads', 'SEO', 'Email'],
    metric: { sign: '−', value: 38, suffix: '%', label: 'cost per lead' },
    bars: [40, 36, 52, 58, 55, 72, 84, 90],
  },
  {
    id: 'sales',
    label: 'Sell more',
    headline: 'Make every visit work harder.',
    text: 'Shopping campaigns, dynamic creative and a checkout that gets out of the way.',
    mix: ['Shopping', 'Retargeting', 'CRO'],
    metric: { sign: '+', value: 64, suffix: '%', label: 'online revenue' },
    bars: [30, 44, 41, 57, 66, 63, 82, 100],
  },
  {
    id: 'loyalty',
    label: 'Keep customers',
    headline: 'Your cheapest growth is already on your list.',
    text: 'Lifecycle email, SMS and loyalty mechanics that bring people back without discount fatigue.',
    mix: ['Email', 'SMS', 'Loyalty'],
    metric: { sign: '+', value: 27, suffix: '%', label: 'repeat purchases' },
    bars: [50, 54, 60, 59, 67, 73, 78, 88],
  },
]

export const projects = [
  {
    id: 'verdant',
    client: 'Verdant Home',
    title: 'Furniture people sit with before they buy',
    category: 'Paid Media',
    year: 2026,
    image: '/images/sofa.webp',
    result: '+182% online sales',
    challenge: 'A premium sofa brand with beautiful product and a long, leaky path to purchase.',
    approach: 'We rebuilt the funnel around room-by-room stories, fabric sample offers and retargeting by style.',
    metrics: [['182%', 'online sales'], ['4.1×', 'return on ad spend'], ['-31%', 'cost per order']],
  },
  {
    id: 'lumen',
    client: 'Lumen Skin',
    title: 'A cleanser launch that sold out twice',
    category: 'Social',
    year: 2026,
    image: '/images/skincare.webp',
    result: '9.4M video views',
    challenge: 'Launching one product into a very crowded shelf with a small budget.',
    approach: 'Sixty creators, one honest format: show your sink, show your skin, no filters.',
    metrics: [['9.4M', 'video views'], ['38k', 'new followers'], ['2×', 'sold out']],
  },
  {
    id: 'ember',
    client: 'Ember & Oak',
    title: 'Booked solid on a Tuesday',
    category: 'SEO',
    year: 2025,
    image: '/images/food.webp',
    result: '+240% bookings',
    challenge: 'Busy weekends, empty weekdays and almost no presence in local search.',
    approach: 'Local SEO, a seasonal menu content series and weekday-only experiences worth searching for.',
    metrics: [['240%', 'online bookings'], ['#1', 'local map result'], ['71%', 'weekday occupancy']],
  },
  {
    id: 'solstice',
    client: 'Solstice Resorts',
    title: 'Direct bookings, without the middleman',
    category: 'Web',
    year: 2025,
    image: '/images/resort.webp',
    result: '+96% direct revenue',
    challenge: 'Third-party booking sites were taking the margin and the guest relationship.',
    approach: 'A faster booking flow, member-only perks and search campaigns that defended the brand name.',
    metrics: [['96%', 'direct revenue'], ['1.2s', 'page load'], ['-44%', 'commission spend']],
  },
  {
    id: 'ironform',
    client: 'Ironform',
    title: 'A gym brand that out-trained January',
    category: 'Brand',
    year: 2025,
    image: '/images/fitness.webp',
    result: '5,200 new members',
    challenge: 'Sign-ups spiked every January and vanished by March.',
    approach: 'A new identity built on showing up, backed by streak rewards and coach-led content.',
    metrics: [['5.2k', 'new members'], ['68%', 'six-month retention'], ['3×', 'brand search']],
  },
  {
    id: 'daybreak',
    client: 'Daybreak Coffee',
    title: 'From corner café to subscription habit',
    category: 'Web',
    year: 2024,
    image: '/images/coffee.webp',
    result: '11k subscribers',
    challenge: 'Great beans, loyal locals and no way to sell beyond the neighbourhood.',
    approach: 'A subscription storefront with a taste quiz and lifecycle emails timed to the last bag.',
    metrics: [['11k', 'subscribers'], ['57%', 'email revenue share'], ['4.8', 'store rating']],
  },
  {
    id: 'tempo',
    client: 'Tempo Watches',
    title: 'Quiet design, loud launch',
    category: 'Brand',
    year: 2024,
    image: '/images/watch.webp',
    result: 'Waitlist of 18k',
    challenge: 'A minimalist product that disappeared in busy feeds.',
    approach: 'Campaigns built from negative space and a numbered waitlist with early access.',
    metrics: [['18k', 'waitlist'], ['42%', 'waitlist conversion'], ['6.3×', 'return on ad spend']],
  },
  {
    id: 'pulse',
    client: 'Pulse Audio',
    title: 'Turning unboxings into a sales channel',
    category: 'Paid Media',
    year: 2024,
    image: '/images/headphones.webp',
    result: '3.9× ROAS',
    challenge: 'Rising ad costs and creative that wore out in days.',
    approach: 'A creator content engine feeding twenty new ad variations into testing every week.',
    metrics: [['3.9×', 'return on ad spend'], ['-27%', 'acquisition cost'], ['+88%', 'revenue']],
  },
]

export const process = [
  { step: '01', title: 'Dig', text: 'We audit your numbers, interview your customers and find where growth is leaking.', image: '/images/boardroom.webp' },
  { step: '02', title: 'Design', text: 'One page of strategy: audience, message, channels, budget and what success looks like.', image: '/images/workshop.webp' },
  { step: '03', title: 'Deploy', text: 'Creative, pages and tracking ship together in two-week sprints. Nothing waits for perfect.', image: '/images/team-laptops.webp' },
  { step: '04', title: 'Double down', text: 'We cut what is quiet, scale what is loud and show you exactly why, every Friday.', image: '/images/high-five.webp' },
]

export const testimonials = [
  { quote: 'They replaced a forty-slide report with one number we all understood. Then they moved it.', name: 'Maya R.', role: 'Founder, Verdant Home' },
  { quote: 'The fastest creative team we have worked with. Ideas on Monday, live ads by Thursday.', name: 'Jonas K.', role: 'CMO, Pulse Audio' },
  { quote: 'We finally own our bookings again. The site alone paid for the whole year.', name: 'Aisha M.', role: 'Director, Solstice Resorts' },
  { quote: 'Honest when something flopped, relentless when something worked. Rare combination.', name: 'Leo T.', role: 'Owner, Ember & Oak' },
  { quote: 'Our subscribers doubled and our inbox filled up with people saying they love the emails.', name: 'Sana P.', role: 'Co-founder, Daybreak Coffee' },
]

export const plans = [
  {
    name: 'Spark',
    price: 2400,
    text: 'For young brands finding the first channel that works.',
    features: ['One core channel', '4 creative assets a month', 'Monthly report', 'Email support'],
  },
  {
    name: 'Surge',
    price: 5800,
    featured: true,
    text: 'For teams ready to scale across search and social.',
    features: ['Three channels', '16 creative assets a month', 'Landing page testing', 'Weekly strategy call', 'Live dashboard'],
  },
  {
    name: 'Summit',
    price: 12500,
    text: 'A full growth team without the hiring round.',
    features: ['All channels', 'Unlimited creative requests', 'Dedicated strategist', 'Brand & video production', 'Quarterly planning'],
  },
]

export const faqs = [
  ['How soon will we see results?', 'Paid media usually shows a direction within three to four weeks. SEO and brand work compound over three to six months.'],
  ['Is there a long contract?', 'Plans start with a three-month first term so there is time to learn, then run month to month.'],
  ['Does the fee include ad spend?', 'No. Media budget is paid directly to the platforms, so you can always see where it goes.'],
  ['Who owns the accounts and creative?', 'You do. Ad accounts, data, designs and code stay with your business.'],
  ['Can you work with our in-house team?', 'Yes. We often run one or two channels alongside an internal team and share a single scoreboard.'],
]

export const timeline = [
  { year: '2018', title: 'Two desks, one client', text: 'Loudmark starts with a bakery, a borrowed camera and a spreadsheet.' },
  { year: '2020', title: 'Performance meets craft', text: 'Media buyers and designers merge into single squads. Results jump.' },
  { year: '2023', title: 'Going global', text: 'Studios open in three time zones so launches never sleep.' },
  { year: '2026', title: 'Forty people strong', text: 'Strategy, creative, media and web under one very loud roof.' },
]

export const values = [
  { title: 'Show the math', text: 'Every claim links to a number you can open yourself.', image: '/images/analytics-laptop.webp' },
  { title: 'Ship early', text: 'A live test beats a perfect deck sitting in a drive.', image: '/images/team-laptops.webp' },
  { title: 'Make it felt', text: 'Performance work is still creative work. Dull is expensive.', image: '/images/gradient-wave.webp' },
  { title: 'Stay curious', text: 'We keep a testing budget for ideas that sound a bit odd.', image: '/images/loft.webp' },
]

export const offices = [
  { city: 'New York', zone: 'America/New_York' },
  { city: 'London', zone: 'Europe/London' },
  { city: 'Mumbai', zone: 'Asia/Kolkata' },
]
