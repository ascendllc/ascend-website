import type { Story } from "../caseStudyStories";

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
				side: { type: "lanes", lanes: [
					{ from: "Dell, HP and Lenovo", to: "Joint plans", text: "Shared goals with each brand team" },
					{ from: "Microsoft", to: "Joint plan", text: "Shared goals with the brand team" },
					{ from: "Intel", to: "Joint plan", text: "Shared goals with the brand team" },
				] },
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
				side: { type: "tiles", items: [
					{ title: "Reach", text: "More people see the message" },
					{ title: "Credibility", text: "Two trusted names behind it" },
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
				side: { type: "lanes", lanes: [
					{ from: "Sales", to: "One plan", text: "Tools and incentives" },
					{ from: "Marketing", to: "One plan", text: "Shared campaigns" },
					{ from: "Partner relations", to: "One plan", text: "Joint business plans" },
				] },
			},
		],
	},
	results: {
		title: "Growth, and partners who invested more",
		lead: "Zones achieved double-digit year-over-year revenue growth across its primary technology brand portfolios.",
		shipped: ["Double-digit revenue growth", "Better sales productivity", "Deeper brand partnerships", "More co-marketing investment", "More partner-driven revenue", "Performance tracking by portfolio"],
	},
};
