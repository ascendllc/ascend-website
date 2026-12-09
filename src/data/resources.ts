export const partners = [
	{ name: "Tyler Carey", role: "Leadership Advisor", org: "Trellis Leadership", slug: "tyler-carey" },
	{ name: "Samuel Ebat", role: "Filmmaker & Creative Director", org: "PIXELtechnics", slug: "samuel-ebat" },
	{ name: "Ben Hamilton", role: "Fractional CSO/CISO", org: "PraeSyn", slug: "ben-hamilton" },
	{ name: "Mike Nakamura", role: "Photographer", org: "Mike Nakamura Photography", slug: "mike-nakamura" },
	{ name: "Alex Polamero", role: "Chief Growth Officer", org: "Ninestone Partners", slug: "alex-polamero" },
	{ name: "Mitch Roberts", role: "Executive Coach & Facilitator", org: "Aligned to Purpose", slug: "mitch-roberts" },
	{ name: "Jay Russo", role: "Owner & President", org: "RB Printing", slug: "jay-russo" },
	{ name: "Dr. Tom Tonkin", role: "Fractional Sales & GTM Leader", org: "The Tonkin Group", slug: "dr-tom-tonkin" },
];

export const partnershipCallouts = [
	{
		eyebrow: "Extended Partnership",
		title: "More Firepower When You Need It",
		bg: "primary",
		paragraphs: [
			[
				{ text: "Brad is also a proud partner with " },
				{ text: "NineStone Partners", bold: true },
				{ text: " — a full-service growth consultancy built to help organizations integrate, optimize, and accelerate. NineStone's team specializes in complex, enterprise-level challenges across technology, sales, and marketing transformation." },
			],
			[
				{ text: "Through this partnership, clients have access to an extended bench of specialists — including system architects, web designers, CRM experts, organizational sales leaders, and executive coaches — ready to step in whenever a need extends beyond what Ascend provides directly." },
			],
		],
		tags: ["System Architecture", "Web Design", "CRM & Technology", "Sales Leadership", "Executive Coaching", "Org Transformation"],
		cta: { label: "Learn More About NineStone Partners", href: "https://ninestonepartners.com/bradstave/" },
		logo: { src: "/images/logo-ninestone.webp", href: "https://ninestonepartners.com/our-partners/" },
	},
	{
		eyebrow: "Security Partnership",
		title: "Enterprise-Grade Cybersecurity, On Demand",
		bg: "#0E09A0",
		paragraphs: [
			[
				{ text: "Ascend also partners with " },
				{ text: "Ben Hamilton", bold: true },
				{ text: ", founder of " },
				{ text: "PraeSyn", bold: true },
				{ text: " — a fractional CSO/CISO practice built for growth-stage and PE-backed companies that need investor-ready security programs without the cost of a full-time hire." },
			],
			[
				{ text: "Through this partnership, Ascend clients who reach a security inflection point — requiring SOC 2, an M&A transaction, or AI adoption — can tap into Ben's expertise directly. PraeSyn delivers board-ready security strategy, compliance readiness, and AI governance frameworks that scale with your business." },
			],
		],
		tags: ["Fractional CSO / CISO", "SOC 2 & ISO 27001", "CMMC Compliance", "AI Security (ISO 42001)", "Investor-Ready Security", "Board-Level Reporting", "M&A Due Diligence"],
		cta: { label: "Learn More About PraeSyn", href: "https://www.praesyn.com/" },
	},
];

export const portfolio = [{name:"Alpine Vertical",url:"https://alpine-vertical.com/",displayUrl:"alpine-vertical.com",screenshot:"/portfolio-alpine-vertical.webp",whatTheyDo:"A ground-up brand and website build for Alpine Vertical, developer of Raven, a hybrid VTOL aircraft. The site introduces Raven across four use-case pages and a working reservation flow, with every spec labeled a target beside a standing development-stage disclaimer.",whatBradDid:["Built the brand identity, visual system, and tone-of-voice guide from the ground up","Built the full website: Home, Aircraft, four Use Case pages, Development & Safety, About, Careers, Contact","Built the working Founders List reservation flow with fully refundable deposit and refund terms","Developed the customer acquisition strategy across five target audiences, including a 45-channel media and community audit","Ran a legal and content review process to keep every page transparent about development stage and target specifications"],tags:["Brand Identity","Web Design & Development","Go-to-Market Strategy"],accent:"#FF0111"},{name:"Ashdon Golf",url:"https://www.ashdongolf.com/",displayUrl:"ashdongolf.com",screenshot:"/portfolio-ashdon-golf.jpg",whatTheyDo:"Ashdon Golf engineers premium putters with geometric precision to stabilize your stroke and eliminate torque. USGA approved and trusted by 10,000+ golfers.",whatBradDid:["Built the full brand identity and visual system","Designed and launched the e-commerce website","Created all creative design, copy, and product storytelling","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Branding","Web Design","E-Commerce","SEO / GEO / AEO"],accent:"#C62828"},{name:"Carteeo",url:"https://carteeo.com/",displayUrl:"carteeo.com",screenshot:"/portfolio-carteoo.webp",whatTheyDo:"Carteeo is the middleware layer that transforms static shopping carts into dynamic, service-ready revenue engines.",whatBradDid:["Developed the full concept and business plan from the ground up","Built the brand identity, creative design system, and visual language","Designed and launched the website","Developed the go-to-market strategy","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Brand Development","Business Planning","GTM Strategy","Web Design"],accent:"#1B2870"},{name:"EventGrizzly",url:"https://eventgrizzly.com/",displayUrl:"eventgrizzly.com",screenshot:"/portfolio-eventgrizzly.webp",whatTheyDo:"EventGrizzly is Ascend's own free event platform: RSVPs, bring lists, meal schedules, volunteer shifts and gift registries on one link, with no guest accounts. Built from a blank repo to launch in under four weeks, it adds AI planning, text reminders, and a connector that lets anyone plan events from Claude.",contributionLabel:"Built and Launched by Ascend",whatBradDid:["Wrote the product spec, brand and locked decisions, then designed and built the full platform in under four weeks","Built event pages for RSVPs, bring lists, meal schedules, volunteer shifts, gift registries and event chat, all with no guest accounts","Built Grizzly George, an AI assistant and event builder on Claude Haiku, capped at cents per use","Built Connect Claude, an MCP server with full OAuth, so anyone can plan events from their own Claude","Set up email (Resend) and carrier-approved text messaging (Telnyx), with attorney-approved consent","Shipped 214 reviewed pull requests with over 1,400 automated tests running on every change","Optimized throughout for SEO, GEO and AEO, with 97 template pages, 15 guides and llms.txt"],tags:["Web App","AI Integration","MCP / Claude","SEO / GEO / AEO"],accent:"#FF5A1F"},{name:"FuelTru",url:"https://www.fueltru.com/",displayUrl:"fueltru.com",screenshot:"/portfolio-fueltru.png",whatTheyDo:"FuelTru uncovers the true cost of your daily drive — calculating what you're really spending on gas, showing exactly how much you'd save switching to an EV, and connecting you with personalized vehicle recommendations and nearby dealerships.",whatBradDid:["Developed the concept, brand name, and visual identity","Designed and built the web application from the ground up","Integrated multiple third-party APIs for real-time gas prices, EV data, and dealership locations","Created all copy and product storytelling","Developed the go-to-market strategy"],tags:["Brand Development","Web App","GTM Strategy","UI/UX Design"],accent:"#22a06b"},{name:"Holiday Windows",url:"https://holidaywindows.org/",displayUrl:"holidaywindows.org",screenshot:"/portfolio-holidaywindows.webp",whatTheyDo:"Holiday Windows is Tacoma's North End advent calendar: neighbors decorate a window, and a new one is revealed every evening from December 1 to 24. The site runs the whole program, from claiming a date and submitting a window to the public reveal, the driving-route map, and the social media posts.",whatBradDid:["Directed the design and user experience of the full site, from the countdown and 24-window advent calendar to the date-claiming flow","Designed and built the database and administration system that manages dates, hosts, and the content for every window","Automated every process so hosts are communicated with dynamically at each step, from claiming a date to submitting their window","Set it up so that when a host provides their content, it posts automatically to the site and to all affiliated social media channels","Integrated multiple third-party services and APIs for email, scheduling, photo storage, mapping, and social media posting","Built a live driving-route map that grows with each nightly reveal"],tags:["UX Design","Database & Admin","Automation","API Integrations","Social Media"],accent:"#5d1b26"},{name:"Keller Williams",contributionLabel:"Brad Stave's Contribution",url:"https://www.lakesamishhome.com/",displayUrl:"lakesamishhome.com",screenshot:"/portfolio-kw.jpg",whatTheyDo:"A premier lakefront home listing in Bellingham, WA. This property was marketed with a full-service promotional strategy built to attract the right buyer.",whatBradDid:["Organized all media capture and 3D tour capture for the listing","Wrote all listing copy and property storytelling","Built and launched the dedicated property website","Developed the full go-to-market strategy for the home","Developed and launched a paid ad engagement series","Developed all supporting social media content and engagement strategy"],tags:["Real Estate Marketing","Listing Strategy","3D Tour","Paid Media","Social Media","SEO / GEO / AEO"],accent:"#B31B1B"},{name:"Larson Electric",url:"https://larson-electric.com/",displayUrl:"larson-electric.com",screenshot:"/portfolio-larson.webp",whatTheyDo:"Larson Electric is a professional electrical services company serving residential and commercial clients with quality, reliability, and care.",whatBradDid:["Developed a full color palette and brand system from the existing logo","Created all creative design, copy, and website","Developed the go-to-market strategy","Built and launched the website","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Branding","Web Design","SEO / GEO / AEO"],accent:"#1B2870"},{name:"Real Estate Sleuth",url:"https://resleuth.com/",displayUrl:"resleuth.com",screenshot:"/portfolio-resleuth.webp",whatTheyDo:"Real Estate Sleuth is an agent engagement platform built to connect real estate professionals with the tools, data, and resources they need to grow.",whatBradDid:["Developed the full externally facing agent engagement marketing plan","Built the brand identity and naming convention","Created all creative design, copy, and website","Developed the go-to-market strategy","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Brand & Naming","Marketing Strategy","Copy & Design","GTM Strategy"],accent:"#F4511E"},{name:"Rose's Landscaping Co",url:"https://staging2.ascendsmartly.com/",displayUrl:"staging2.ascendsmartly.com",screenshot:"/portfolio-roses-landscaping.webp",whatTheyDo:"Rose's Landscaping Co is a women-owned, family-operated lawn care and landscaping company serving University Place, WA and the greater South Sound — offering professional lawn care, planting, shrub care, and property cleanup.",whatBradDid:["Built the brand identity and visual system","Created all creative design, copy, and website","Designed the lead capture and free-quote experience","Developed the go-to-market and local positioning strategy","Built and launched the website","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Branding","Web Design","Lead Generation","Local SEO"],accent:"#2F5D3A"},{name:"Trail Life Troop 337 (Trail Forged)",url:"https://trailforged.org/",displayUrl:"trailforged.org",screenshot:"/portfolio-trailforged.webp",whatTheyDo:"Trail Forged is the online home of Trail Life Troop 337 in Federal Way, WA, a Christ-centered outdoor adventure and character program for boys. It introduces the troop to prospective families and gives current families one place to find what's happening.",whatBradDid:["Designed and built the full website, from the mission and vision to meeting details, leadership, and FAQs","Built a live fundraising section that embeds the troop's campaign with real-time progress, and automatically retires itself when the campaign ends","Connected the site to the troop's live events feed so prospective families can see the kinds of outings the troop actually runs","Added an easy path to reach the troop: an in-page contact form, phone and email, and a clear call to visit","Built a secured photo-sharing area at trailforged.org/upload where families submit photos from outings, protected from bots and spam, resized automatically, and stored privately behind a password-protected gallery for leadership","Added Chip, an AI assistant that answers visitor questions using only the troop's own content","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Web Design","Live Integrations","Secure Photo Sharing","AI Assistant","SEO / GEO / AEO"],accent:"#B22A2A"},{name:"True North CRE",url:"https://truenorthmultifamily.com/",displayUrl:"truenorthmultifamily.com",screenshot:"/portfolio-true-north.webp",whatTheyDo:"True North CRE is the Los Angeles multifamily investment sales practice of broker John Swartz. The site puts his 85 closed sales up front, turns a building address into a valuation request in about 60 seconds, and runs on a custom content management system his team updates themselves.",whatBradDid:["Designed and built the full custom website from John's design direction, with a dedicated page for each of 85 closed sales","Built a custom content management system (Sanity) so the True North team can edit and publish sales, listings, bios and market reports on their own","Built the valuation request flow with Google address autocomplete, delivered straight into Follow Up Boss","Connected the mailing list to ActiveCampaign, with separate, confirmed email and text consent","Built 30 neighborhood market pages and a facts page for search and AI discovery","Redirected every page of the old domain so links and search rankings carried over","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Web Design","CMS","Lead Generation","CRM Integration","SEO / GEO / AEO"],accent:"#B08D57"},{name:"Washington Accounting & Financial Services",url:"/finance",displayUrl:"finance.ascendsmartly.com",screenshot:"/portfolio-washington-finance.png",whatTheyDo:"Washington Accounting & Financial Services is a Seattle-based CPA and financial advisory firm offering accounting, tax planning, fractional CFO services, and wealth management — built by Ascend as a full-scale demo of what a complete finance industry marketing system looks like.",whatBradDid:["Built the full brand identity and visual system from the ground up","Designed and launched the complete multi-page website","Created all creative design, copy, and service page content","Built the AI assistant and configured the lead capture experience","Developed paid ad landing pages for four distinct audience segments","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Branding","Web Design","AI Assistant","Paid Media","SEO / GEO / AEO"],accent:"#2D6A4F"},{name:"Washington Law",url:"/law",displayUrl:"law.ascendsmartly.com",screenshot:"/portfolio-washington-law.png",whatTheyDo:"Washington Law is a Seattle boutique law firm built by Ascend as a full-scale demo of what a complete legal industry marketing system looks like — featuring 8 practice areas, attorney bios, results showcase, client insights, and a seamless consultation booking flow.",whatBradDid:["Built the full brand identity and visual system from the ground up","Designed and launched the complete multi-page website","Created all creative design, copy, and practice area content","Built the AI assistant and configured the lead capture experience","Developed paid ad landing pages for four distinct practice areas","Optimized throughout for SEO, GEO, and AEO/IEO"],tags:["Branding","Web Design","AI Assistant","Paid Media","SEO / GEO / AEO"],accent:"#B8902A"},{name:"The Wide Lens Podcast",contributionLabel:"Ascend's Contribution",url:"https://www.widelenspodcast.com/",displayUrl:"widelenspodcast.com",screenshot:"/portfolio-widelens.webp",whatTheyDo:"The Wide Lens Podcast goes beyond the headlines to reveal the untold stories and hidden layers behind the events you thought you knew. Hosted by Brad Stave, it's one of the fastest-growing new long-form interview podcasts.",whatBradDid:["Produced the full podcast from concept to ongoing episode releases","Engineered all audio production, recording, and post-production","Led all creative development including branding, format, and show identity","Serves as host — conducting every long-form interview and conversation","Built and launched the podcast website","Developed and executed the full promotion strategy and social media presence"],tags:["Podcast Production","Audio Engineering","Creative Development","Hosting","Web Design","Social Media"],accent:"#1B2870"},{name:"Water Mission",contributionLabel:"Brad Stave's Contribution",url:"https://watermission.org/",displayUrl:"watermission.org",screenshot:"/portfolio-watermission.webp",whatTheyDo:"Water Mission is a global, faith-based nonprofit providing safe water, sanitation, and hygiene solutions to communities in need across more than 60 countries.",whatBradDid:["Led the team that built out the full UX and creative design","Developed all content copy across the site","Executed the design build with full existing brand integration","Optimized throughout for SEO, GEO, and AEO/IEO","Developed and launched a paid ad engagement series","Built out the social media plan and engagement strategy"],tags:["UX & Creative Design","Content Copy","Brand Integration","SEO / GEO / AEO","Paid Media","Social Media"],accent:"#F4511E"}];

export const testimonials = [
	{
		name: "Luke Wilson",
		role: "Former Category Manager",
		org: "Zones, LLC",
		quote:
			"Brad brought an incredible mix of strategic vision and executional precision. His ability to connect partner goals with sales team capabilities translated into record growth.",
	},
	{
		name: "Jon Snyder",
		role: "Brand Specialist",
		org: "VisionFund International",
		quote:
			"Brad led me and our global brand unification with clarity, empathy, and vision — turning a fragmented network into one cohesive story the whole organization could own.",
	},
	{
		name: "Chuck Fultz",
		role: "Marketing Director",
		org: "Water Mission",
		quote:
			"Brad's strategic leadership, clear vision, and decisive execution brought unprecedented momentum to our donor engagement efforts. His ability to unite creative, content, and campaign strategy delivered measurable impact — driving the most successful Q1 we've ever had.",
	},
	{
		name: "Jonathan Fawcett",
		role: "Marketing Manager",
		org: "Water Mission",
		quote:
			"When Hurricane Helene hit, Brad swiftly launched a digital strategy to communicate our response and rally support. His quick action inspired both new and existing donors to give generously, helping deliver critical aid to those affected by the storm.",
	},
];

export const faqs = [
	{
		q: "What is Ascend Consulting?",
		a: "Ascend Consulting is a strategic marketing and growth consultancy founded by Brad Stave, based in Tacoma, Washington. We help nonprofits, technology companies, and growth-stage businesses rise with purpose — combining data-driven growth marketing, brand development, AI-powered systems, sales enablement, and creative storytelling to deliver measurable results.",
	},
	{
		q: "Who is Brad Stave?",
		a: "Brad Stave is the Founder and Principal Consultant of Ascend Consulting. He is a senior marketing executive with 20+ years of global leadership experience across nonprofit, technology, and corporate sectors — including senior roles at Water Mission, VisionFund International, and Zones, LLC. He is also a partner at NineStone Partners.",
	},
	{
		q: "What services does Ascend Consulting offer?",
		a: "Ascend offers seven core service lines: Growth Marketing Strategy, Brand Alignment & Storytelling, Sales Enablement, Lifecycle Marketing Systems, Digital Acquisition & Growth, Creative Design & Content Development, and Podcast Production. Extended capabilities include AI Integration, CRM Development, Public Relations, SEO, and Social Media. Ascend also offers BrandRise™ — a complete packaged solution for building or relaunching an organization's brand, marketing, and promotional presence, available in four upfront tiers starting at $3,500 or as a $250/month BrandRise Monthly subscription with zero upfront cost.",
	},
	{
		q: "What is BrandRise™?",
		a: "BrandRise™ is Ascend Consulting's complete organizational brand-launch system — designed for organizations that need to build or relaunch their brand, marketing, and digital presence. It covers everything from brand strategy and visual identity through website launch, go-to-market planning, and promotional execution. Choose from four upfront tiers — Bronze ($3,500), Silver ($7,500), Gold ($16,500), and Platinum (starting at $33,500) — or the BrandRise Monthly subscription at $250/month with zero upfront cost (2-year minimum). An optional $100/month Ongoing Care Plan is available for any tier or existing brand.",
	},
	{
		q: "What does each BrandRise™ tier include?",
		a: "BrandRise Monthly ($250/month, zero upfront, 2-year minimum): a custom mobile-optimized website, one scrolling site, professional branded email, fast secure hosting, Google Workspace (Gmail, Calendar, Drive, Docs, Sheets, Meet, shared storage), basic SEO, minor monthly updates, and two seasonal refreshes per year. Bronze ($3,500): brand strategy, logo and visual identity, color/typography system, brand standards guide, and a professional website. Silver ($7,500): adds messaging architecture, go-to-market planning, social media setup, and email marketing. Gold ($16,500) — the most popular tier — adds a full digital campaign, lead generation strategy, content program, and SEO/GEO/AEO optimization. Platinum (starting at $33,500): all Gold deliverables plus a full promotional campaign, paid media strategy, PR groundwork, advanced analytics, and 60 days of post-launch support. An optional Ongoing Care Plan ($100/month, 2-year minimum) keeps everything running long after launch.",
	},
	{
		q: "How is BrandRise™ different from Ascend's regular consulting services?",
		a: "BrandRise™ is a packaged, productized offering — it gives organizations a clear scope, defined deliverables, and fixed pricing upfront, so there is no ambiguity about what is included or what it costs. Ascend's standard consulting services are typically custom-scoped engagements built around a client's specific needs. BrandRise™ is ideal for organizations that need a complete brand and marketing build or relaunch and want to move quickly with a known budget.",
	},
	{
		q: "Does Ascend Consulting work with nonprofits?",
		a: "Yes — nonprofit marketing is a core strength. Brad has led marketing at Water Mission and VisionFund International, driving record donor acquisition, reactivating lapsed supporters, executing disaster response campaigns, and unifying global brand networks across 30+ countries.",
	},
	{
		q: "Where is Ascend Consulting based?",
		a: "Ascend Consulting is headquartered in Tacoma, Washington, and works with clients across the United States and internationally — from technology and IT sectors to nonprofit, faith-based, and professional services organizations worldwide.",
	},
	{
		q: "How do I work with Ascend Consulting?",
		a: "Start with a free, no-pressure consultation. Book directly through our calendar or reach Brad at brad@ascendsmartly.com or +1.253.486.2452. The initial conversation is designed to understand your goals and explore how Ascend can support your organization's growth.",
	},
	{
		q: "What results has Ascend delivered for clients?",
		a: "Results include: record-breaking Q1 donor revenue for Water Mission, unifying 30+ country offices under one global brand identity for VisionFund International, and delivering double-digit year-over-year revenue growth across Dell, HP, Lenovo, Microsoft, and Intel portfolios for Zones, LLC.",
	},
	{
		q: "What makes Ascend different from a traditional marketing agency?",
		a: "Ascend operates as a strategic partner, not a vendor. You get C-suite-level marketing leadership and hands-on execution from someone who has led global marketing at scale — without the overhead of a large agency. Ascend also brings a trusted partner network for specialized expertise in leadership, cybersecurity, creative production, commercial printing, and fractional sales leadership.",
	},
	{
		q: "What brands and websites has Ascend built?",
		a: "Ascend has built brands, websites, go-to-market strategies, and media productions for: Ashdon Golf (full brand identity, e-commerce website, creative design, and GTM strategy), Carteeo (full concept, business plan, brand identity, and website), FuelTru (concept, brand identity, web application, and go-to-market strategy), Keller Williams — Lake Samish (media capture, 3D tour, copywriting, dedicated property website, GTM strategy, paid ad series, and social media strategy for a premier lakefront listing in Bellingham, WA), Larson Electric (brand system, creative design, copy, and website), Real Estate Sleuth (brand naming, creative design, copy, website, and GTM strategy), The Wide Lens Podcast (full podcast production, audio engineering, creative development, hosting, website design, and social media promotion), Washington Accounting & Financial Services (full brand identity, multi-page website, AI assistant, paid ad landing pages, and SEO/GEO/AEO — built as a complete finance industry marketing demo), Washington Law (full brand identity, multi-page website, AI assistant, paid ad landing pages, and SEO/GEO/AEO — built as a complete legal industry marketing demo), and Water Mission (UX, creative design, content copy, brand integration, SEO/GEO/AEO, paid media, and social media strategy).",
	},
	{
		q: "Does Ascend Consulting offer SEO, GEO, and AEO/IEO optimization?",
		a: "Yes — these are embedded in every engagement, not offered as an add-on. SEO (Search Engine Optimization) ensures visibility in traditional search. GEO (Generative Engine Optimization) prepares your content to surface in AI-powered search tools like ChatGPT and Perplexity. AEO/IEO (Answer and Intent Engine Optimization) structures your content so AI answers questions about your organization accurately and favorably.",
	},
	{
		q: "Does Ascend work with startups and new businesses?",
		a: "Yes. Ascend works with startups at any stage — from concept to launch. Services include business planning, brand identity, creative design, website launch, go-to-market strategy, paid media, and full SEO/GEO/AEO optimization.",
	},
	{
		q: "Does Ascend offer podcast production and audio engineering services?",
		a: "Yes. Ascend provides full-service podcast production — from concept development and show branding through audio engineering, post-production, website design, and social media promotion. Brad Stave personally engineers, hosts, and manages all production of The Wide Lens Podcast, one of the fastest-growing new long-form interview podcasts with tens of thousands of listeners across Apple Podcasts, Spotify, and YouTube.",
	},
	{
		q: "Does Ascend Consulting offer B2B marketing and Account-Based Marketing (ABM) training?",
		a: "Yes. Ascend Consulting designs and delivers custom B2B and ABM masterclass sessions built around Ninestone's Progression of Performance™ framework — Learn, Practice, Rehearse, Perform. Every session is tailored to the client's specific markets, customer segments, and growth priorities.",
	},
	{
		q: "Can Ascend Consulting help align our CRM, sales processes, and e-commerce systems?",
		a: "Yes. Ascend Consulting — through its trusted partner network — provides comprehensive revenue systems assessments that align sales architecture, CRM platforms (including HubSpot), and e-commerce operations. This includes buyer journey mapping, HubSpot ecosystem audits, e-commerce audits, sales motion design, and unified implementation roadmaps.",
	},
	{
		q: "What is The Wide Lens Podcast?",
		a: "The Wide Lens Podcast is a long-form interview podcast hosted by Brad Stave, Founder of Ascend Consulting. It goes beyond the headlines to reveal the untold stories and hidden layers behind the events you thought you knew. One of the fastest-growing new long-form interview podcasts, it draws tens of thousands of listeners and is available on Apple Podcasts, Spotify, YouTube, and other major platforms.",
	},
	{
		q: "Does Ascend Consulting offer podcast production services?",
		a: "Yes — podcast production is one of Ascend's core service lines. It covers show concept and format development, audio engineering and post-production, branding, a dedicated podcast website, hosting and distribution setup, guest coordination, and episode promotion. Brad Stave personally engineers, hosts, and produces The Wide Lens Podcast, bringing that same hands-on production discipline to client engagements.",
	},
	{
		q: "How much does a strategic marketing consultant cost?",
		a: "It depends on scope. Ascend's productized BrandRise™ packages have fixed, published pricing — four upfront tiers from $3,500 to $33,500+, or a $250/month subscription with zero upfront cost. Custom consulting engagements (growth strategy, sales enablement, lifecycle marketing, and similar work) are scoped to the specific project, since needs vary widely by organization size and goals. Every engagement starts with a free, no-pressure consultation to discuss scope and pricing.",
	},
	{
		q: "Who does marketing for nonprofits near Tacoma, WA?",
		a: "Ascend Consulting, founded by Brad Stave and headquartered in Tacoma, WA, specializes in nonprofit marketing — including donor lifecycle marketing, brand unification, and growth strategy. Brad has led marketing at Water Mission and VisionFund International, and Ascend works with nonprofits across the Pacific Northwest and nationally, both in person and remotely.",
	},
	{
		q: "Does Ascend Consulting work with clients outside of Washington state?",
		a: "Yes. While Ascend is headquartered in Tacoma, WA, the consultancy works with clients across the United States and internationally — spanning technology, nonprofit, faith-based, and professional services organizations. Most engagements are run remotely, with in-person work available for Pacific Northwest clients.",
	},
	{
		q: "What industries does Ascend Consulting specialize in?",
		a: "Ascend has the deepest experience in nonprofit and faith-based organizations, technology and IT, professional services (legal and accounting/finance, via the Industry Solutions line), and real estate marketing. That said, the underlying growth marketing, brand, and sales enablement systems Ascend builds apply across industries — the consultancy also works with startups, corporate teams, and growth-stage businesses outside those core sectors.",
	},
	{
		q: "What's the difference between BrandRise Monthly and the upfront BrandRise tiers?",
		a: "BrandRise Monthly is a $250/month subscription with zero upfront cost (2-year minimum) — a custom one-page website, branded email, hosting, Google Workspace, basic SEO, and ongoing minor updates. The upfront tiers (Bronze through Platinum, $3,500–$33,500+) are one-time, more comprehensive brand-launch packages that scale up to full brand architecture, multi-page sites, advanced SEO/GEO/AEO, paid media strategy, and PR groundwork. Monthly suits organizations that want to start immediately without a large upfront investment; the upfront tiers suit organizations ready to build a complete brand system in one engagement.",
	},
];
