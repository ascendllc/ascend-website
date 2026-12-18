import type { Story } from "../caseStudyStories";

const wide = { width: 1600, height: 870 };
const card = { width: 1600, height: 800 };
const phone = { width: 640, height: 1385 };

export const zones: Story = {
	glance: [
		{ label: "The goal", title: "Grow in a crowded channel", text: "Zones wanted faster growth across its biggest technology brands." },
		{ label: "What we built", title: "One growth plan", text: "Joint plans with each brand, stronger sales tools and shared marketing campaigns." },
		{ label: "What changed", title: "Double-digit growth", text: "Revenue grew year over year across the primary brand portfolios." },
	],
	organization: {
		title: "IT solutions, backed by the biggest names in technology",
		paragraphs: [
			"Zones is a leading provider of IT solutions and services that manages multimillion-dollar portfolios for global technology brands.",
			"Brad Stave led this work as Director of Strategic Brands.",
		],
		blocks: [
			{ type: "browser", shot: { ...wide, src: "/images/cs-zones-home.webp", alt: "Zones home page, with the headline First Choice for IT and two colleagues at a laptop", url: "zones.com" }, caption: "Zones' own website, December 2026." },
			{ type: "browser", shot: { ...wide, src: "/images/cs-zones-showcase.webp", alt: "The Zones Partner Showcases page, with a row of technology products", url: "zones.com" }, caption: "Brand partners still have their own showcases on the site." },
			{ type: "chips", title: "The brand portfolios", items: ["Dell", "HP", "Lenovo", "Microsoft", "Intel"] },
			{ type: "chips", title: "The team behind the growth", items: ["Marketing managers", "Project managers", "Relationship brand managers"] },
		],
	},
	challenge: {
		title: "Growth that had to come from working together",
		lead: "Brands, sales and marketing each held part of the answer. Here is how they were connected.",
		beforeLabel: "The need",
		afterLabel: "The answer",
		rows: [
			{ before: "Deeper ties with top technology brands", after: "Joint business plans with each one" },
			{ before: "Sales teams with better resources", after: "Training, toolkits and incentives" },
			{ before: "Marketing, training and incentives in step", after: "One coordinated growth plan" },
			{ before: "Momentum across many product lines", after: "Performance tracked by portfolio" },
		],
	},
	approach: {
		title: "Five moves, one growth plan",
		lead: "Each move made the next one stronger.",
		chapters: [
			{
				title: "Plan with the brands",
				lead: "Joint business plans gave Zones and each brand team the same goals.",
				side: { type: "browser", shot: { ...wide, src: "/images/cs-zones-dell.webp", alt: "The Dell showcase on zones.com, with servers, laptops and monitors", url: "zones.com" }, caption: "Dell's showcase on zones.com today." },
				below: [{
					type: "gallery",
					items: [
						{ shot: { ...card, src: "/images/cs-zones-hp.webp", alt: "The HP showcase on zones.com, with printers, monitors and laptops" }, title: "HP", text: "One of five joint business plans" },
						{ shot: { ...card, src: "/images/cs-zones-lenovo.webp", alt: "The Lenovo showcase on zones.com, with monitors, a laptop and a small desktop" }, title: "Lenovo", text: "Shared goals with the brand team" },
						{ shot: { ...card, src: "/images/cs-zones-microsoft.webp", alt: "The Microsoft showcase on zones.com, with the words The digital workplace, fit for the future" }, title: "Microsoft", text: "Planned together, measured together" },
						{ shot: { ...card, src: "/images/cs-zones-intel.webp", alt: "The Intel showcase on zones.com, with a banner about AI PCs" }, title: "Intel", text: "Part of the same growth plan" },
					],
					note: "Brand showcases from zones.com, December 2026.",
				}],
			},
			{
				title: "Equip the sales team",
				lead: "Salespeople got the knowledge, the materials and the reasons to sell.",
				side: { type: "photo", shot: { width: 1400, height: 934, src: "/images/cs-zones.webp", alt: "A team in a meeting, with a woman pointing to sticky notes on a whiteboard" } },
				below: [{ type: "flow", title: "What sales enablement included", steps: [
					{ title: "Training", text: "Know the products" },
					{ title: "Toolkits", text: "Have the right materials" },
					{ title: "Incentives", text: "Have a reason to focus" },
				] }],
			},
			{
				title: "Go to market together",
				lead: "Campaigns shared with brand partners added reach and credibility.",
				points: ["Reach: more people see the message", "Credibility: two trusted names behind it"],
				side: { type: "phones", shots: [
					{ ...phone, src: "/images/cs-zones-phone-home.webp", alt: "Zones home page on a phone, with a Microsoft 365 promotion under the main photo" },
					{ ...phone, src: "/images/cs-zones-phone-dell.webp", alt: "The Dell showcase on a phone" },
				] },
			},
			{
				title: "Track what pays off",
				lead: "Performance tracking showed the return on each portfolio, and where to adjust.",
				side: { type: "chips", title: "What tracking made possible", items: ["Measure portfolio ROI", "See results by portfolio", "Improve returns"] },
			},
			{
				title: "Keep everyone aligned",
				lead: "One cross-functional team kept sales, marketing and partner relations moving together.",
				side: { type: "photo", shot: { width: 850, height: 850, src: "/images/cs-zones-team.webp", alt: "A woman leading a discussion with colleagues around a table" }, caption: "Photo from zones.com." },
				below: [{ type: "lanes", lanes: [
					{ from: "Sales", to: "One plan", text: "Tools and incentives" },
					{ from: "Marketing", to: "One plan", text: "Shared campaigns" },
					{ from: "Partner relations", to: "One plan", text: "Joint business plans" },
				] }],
			},
		],
	},
	results: {
		title: "Growth, and partners who invested more",
		lead: "Zones achieved double-digit year-over-year revenue growth across its primary technology brand portfolios.",
		shipped: ["Double-digit revenue growth", "Better sales productivity", "Deeper brand partnerships", "More co-marketing investment", "More partner-driven revenue", "Performance tracking by portfolio"],
	},
};
