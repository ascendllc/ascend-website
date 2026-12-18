import type { Story } from "../caseStudyStories";

const page = { width: 1600, height: 1000 };
const photo = { width: 1200, height: 800 };
const phone = { width: 640, height: 1385 };

export const ashdonGolf: Story = {
	glance: [
		{ label: "The problem", title: "A great putter, hidden", text: "The product was strong. The site had no brand, no modern design and no working way to buy." },
		{ label: "What we built", title: "Brand to checkout", text: "A new identity, new creative, a new website and store, and a plan to bring golfers to it." },
		{ label: "What changed", title: "Ready to compete", text: "Golfers can see the quality, find the putter that fits them and buy it in one place." },
	],
	organization: {
		title: "Putters engineered by geometry",
		paragraphs: [
			"Ashdon Golf builds premium putters with geometric precision, designed to steady the stroke and cut torque.",
			"The company is building a modern performance golf brand on craftsmanship, engineering and helping golfers putt better.",
		],
		blocks: [
			{ type: "photo", shot: { ...photo, src: "/images/cs-ashdon-series.webp", alt: "Ashdon Golf's Bermuda Triangle putter series" }, caption: "The Bermuda Triangle series. Photo from ashdongolf.com." },
			{ type: "figures", items: [
				{ value: "20,000+", label: "Golfers" },
				{ value: "USGA", label: "Conforming putters" },
				{ value: "30 days", label: "Hassle-free returns" },
			], note: "As published on ashdongolf.com, December 2026.", noteHref: "https://www.ashdongolf.com/" },
		],
	},
	challenge: {
		title: "The product was ahead of the brand",
		lead: "Ashdon could not show its quality or compete with modern golf brands. Here is what had to change.",
		rows: [
			{ before: "No cohesive identity or brand voice", after: "A complete brand system, from logo to voice" },
			{ before: "A dated site with no clear path to buy", after: "A modern, mobile-first site built to convert" },
			{ before: "No professional photos or video", after: "New product, lifestyle and video assets" },
			{ before: "No working store or catalog", after: "A full Shopify store with email flows" },
			{ before: "No clear positioning or product story", after: "A performance story told on every page" },
			{ before: "No plan for growth after launch", after: "A go-to-market and paid search plan" },
		],
	},
	approach: {
		title: "Seven parts, one system",
		lead: "Every piece was built to work with the others, from the logo to the ads.",
		chapters: [
			{
				title: "A brand built from zero",
				lead: "Ashdon now looks and sounds like a premium performance brand.",
				points: ["Logo mark, color and typography", "A defined brand voice", "A framework for positioning each product"],
				side: { type: "browser", shot: { width: 1280, height: 720, src: "/images/cs-ashdon-brand.webp", alt: "The Ashdon Golf brand story page, with the headline Built With a Reason for Every Decision", url: "ashdongolf.com/about" } },
			},
			{
				title: "A site that shows the engineering",
				lead: "High-contrast pages make the case for the putter before asking for the sale.",
				points: ["Mobile-first design", "Simple navigation", "Reviews and proof built in"],
				side: { type: "phones", shots: [
					{ ...phone, src: "/images/cs-ashdon-phone-home.webp", alt: "Ashdon Golf home page on a phone, with buttons to find your Ashdon or shop putters" },
					{ ...phone, src: "/images/cs-ashdon-phone-fitting.webp", alt: "The putter fitting guide on a phone" },
				] },
				below: [{ type: "browser", shot: { width: 1280, height: 720, src: "/images/cs-ashdon-technology.webp", alt: "The Ashdon Golf technology page, with the headline Built on Geometry, Proven on Greens", url: "ashdongolf.com/technology" } }],
			},
			{
				title: "All-new creative",
				lead: "Photography and video that communicate quality at a glance.",
				side: { type: "photo", shot: { ...photo, src: "/images/cs-ashdon-video.webp", alt: "Still from an Ashdon Golf video comparing putters side by side" }, caption: "A still from one of the videos on ashdongolf.com." },
				below: [{ type: "chips", title: "What was produced", items: ["Product photography", "Lifestyle photography", "Short-form video", "Hero visuals", "Banners", "Branded graphics"] }],
			},
			{
				title: "A store that runs",
				lead: "Shopify handles the selling, with everything behind the scenes set up and connected.",
				side: { type: "browser", shot: { ...page, src: "/images/cs-ashdon-shop.webp", alt: "The Ashdon Golf shop, showing putters for sale", url: "ashdongolf.com/shop" } },
				below: [{ type: "chips", title: "Connected in Shopify", items: ["Product catalog", "Inventory and SKUs", "Payments", "Fulfillment", "Automated emails", "Analytics"] }],
			},
			{
				title: "Help at any hour",
				lead: "An AI chatbot answers product questions and guides golfers through the purchase.",
				side: { type: "tiles", items: [
					{ title: "Answers", text: "Product questions, right away" },
					{ title: "Guides", text: "Golfers through the purchase" },
					{ title: "Teaches", text: "How the putters work" },
					{ title: "Lightens", text: "The load on customer service" },
				] },
			},
			{
				title: "A plan to go to market",
				lead: "The launch was the start. The plan covers how Ashdon keeps growing after it.",
				side: { type: "chips", title: "What the plan covers", items: ["Launch messaging", "Social media", "Email flows", "Paid media", "Influencers", "Ambassadors"] },
			},
			{
				title: "Ads that land somewhere",
				lead: "A Google Ads strategy, paired with four landing pages for four kinds of buyers.",
				side: { type: "browser", shot: { ...page, src: "/images/cs-ashdon-fitting.webp", alt: "The Ashdon putter fitting guide, for golfers who want help choosing", url: "ashdongolf.com/fitting" } },
				below: [{ type: "lanes", lanes: [
					{ from: "Anyone who wants more forgiveness", to: "General sales page", text: "The broadest way in" },
					{ from: "Golfers ready to decide", to: "Single putter page", text: "One product, in depth" },
					{ from: "Golfers who want to improve", to: "Free putting tips", text: "Value first, then the putter" },
					{ from: "Golfers who want guidance", to: "Putter finder quiz", text: "A personal path to a putter" },
				] }],
			},
		],
	},
	results: {
		title: "From dated to dynamic",
		lead: "Ashdon now has the brand, the creative, the store and the plan to compete with the top names in golf.",
		shipped: ["Complete brand identity", "Rebuilt website", "Photography and video", "Shopify store", "AI chatbot", "Go-to-market and paid ads strategy"],
	},
};
