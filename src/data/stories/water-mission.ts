import type { Story } from "../caseStudyStories";

const page = { width: 1600, height: 1000 };
const note = "FY25 Q1, mass market channel.";

export const waterMissionGrowth: Story = {
	glance: [
		{ label: "The goal", title: "Grow on every measure", text: "More donors, more gifts and better retention, including after the headlines fade." },
		{ label: "What we built", title: "A new marketing engine", text: "A rebuilt donor journey, targeted win-back campaigns and dashboards to steer by." },
		{ label: "What changed", title: "A record first quarter", text: "The strongest Q1 in Water Mission's history, across every tracked donor measure." },
	],
	organization: {
		title: "Safe water for people in need",
		paragraphs: [
			"Water Mission is a global, faith-based nonprofit that provides safe water, sanitation and hygiene solutions.",
			"Brad Stave led this work as Senior Director of Marketing & Communications.",
		],
		blocks: [
			{ type: "browser", shot: { ...page, src: "/images/cs-water-mission-home.webp", alt: "Water Mission home page, with the headline 2 Billion People Lack Access to Safe Water", url: "watermission.org" }, caption: "Water Mission's own website, December 2026." },
			{ type: "figures", items: [
				{ value: "+60%", label: "Total gross revenue" },
				{ value: "+70%", label: "Active donors" },
				{ value: "+50%", label: "Number of gifts" },
			], note: `${note} Revenue growth is year over year.` },
		],
	},
	challenge: {
		title: "Turn a moment of generosity into a relationship",
		lead: "Disasters bring in new donors. The harder job is keeping them. Here is what was asked, and what happened.",
		beforeLabel: "The goal",
		afterLabel: "The result",
		rows: [
			{ before: "Grow gross revenue", after: "Up 60% year over year" },
			{ before: "Grow the active donor base", after: "70% more active donors" },
			{ before: "Increase the number of gifts", after: "50% more gifts" },
			{ before: "Raise the average gift", after: "Up 7%" },
			{ before: "Win back lapsed donors", after: "Reactivation up for 1-year and 2-year lapsed donors" },
			{ before: "Attract new donors at scale", after: "New donor acquisition up 250%" },
		],
	},
	approach: {
		title: "Five changes to one engine",
		lead: "The work began with a full audit of how donors arrive, give and stay.",
		chapters: [
			{
				title: "Rebuild the donor journey",
				lead: "Communication was redesigned from the first touch to long-term giving.",
				side: { type: "photo", shot: { width: 1400, height: 934, src: "/images/cs-water-mission-growth.webp", alt: "Volunteers loading boxes of supplies" } },
			},
			{
				title: "Win back lapsed donors",
				lead: "Segmented campaigns spoke to people based on how long it had been since their last gift.",
				side: { type: "bars", title: "The longest-lapsed donors responded most", items: [{ label: "2-year lapsed donors", value: 110 }, { label: "1-year lapsed donors", value: 30 }], suffix: "%", note: `Lapsed donor reactivation. ${note}` },
			},
			{
				title: "Keep disaster donors",
				lead: "A new framework turned the urgency of a disaster response into lasting support.",
				side: { type: "browser", shot: { ...page, src: "/images/cs-water-mission-monthly.webp", alt: "Water Mission's Give Monthly page", url: "watermission.org/join-us/give-monthly" }, caption: "Monthly giving on Water Mission's own site." },
				below: [{ type: "flow", title: "From response to relationship", steps: [
					{ title: "Disaster strikes", text: "Attention and urgency peak" },
					{ title: "First gift", text: "A new donor responds" },
					{ title: "Follow-up", text: "Communication continues the story" },
					{ title: "Long-term giving", text: "The donor stays" },
				] }],
			},
			{
				title: "Measure what matters",
				lead: "Dashboards let the team track the key measures and adjust as it went.",
				side: { type: "chips", title: "Measures to steer by", items: ["Gross revenue", "Active donor mix", "Gift volume", "Average gift", "Retention"] },
			},
			{
				title: "One team, one plan",
				lead: "Marketing, communications and fundraising worked toward the same goals.",
				side: { type: "lanes", lanes: [
					{ from: "Marketing", to: "Shared goals", text: "Reach and acquisition" },
					{ from: "Communications", to: "Shared goals", text: "Story and follow-up" },
					{ from: "Fundraising", to: "Shared goals", text: "Gifts and relationships" },
				] },
			},
		],
	},
	results: {
		title: "The strongest first quarter in Water Mission's history",
		lead: "Every tracked donor measure grew, led by new revenue and new donors.",
		blocks: [{
			type: "bars",
			title: "Growth in FY25 Q1",
			prefix: "+",
			suffix: "%",
			items: [
				{ label: "New gross revenue", value: 300 },
				{ label: "Acquired donors", value: 250 },
				{ label: "2-year lapsed donor reactivation", value: 110 },
				{ label: "Active donors", value: 70 },
				{ label: "Total gross revenue", value: 60 },
				{ label: "Number of gifts", value: 50 },
				{ label: "1-year lapsed donor reactivation", value: 30 },
				{ label: "Average gift size", value: 7 },
			],
			note: "Mass market channel.",
		}],
		shipped: ["Full donor lifecycle audit", "Rebuilt donor journey", "Segmented win-back campaigns", "Disaster-to-retention framework", "Performance dashboards", "Aligned teams"],
	},
};

export const waterMissionDigital: Story = {
	glance: [
		{ label: "The goal", title: "New donors, fast", text: "Water Mission needed digital channels that could bring in new supporters at scale." },
		{ label: "What we built", title: "A digital engine", text: "Paid media, real-time disaster campaigns and a path from first visit to lasting support." },
		{ label: "What changed", title: "Record acquisition", text: "Digital became a primary source of new donors." },
	],
	organization: {
		title: "Safe water for people in need",
		paragraphs: [
			"Water Mission is a global, faith-based nonprofit that provides safe water, sanitation and hygiene solutions.",
			"Brad Stave led the design and execution of its digital acquisition strategy.",
		],
		blocks: [
			{ type: "browser", shot: { ...page, src: "/images/cs-water-mission-home.webp", alt: "Water Mission home page, with the headline 2 Billion People Lack Access to Safe Water", url: "watermission.org" }, caption: "Water Mission's own website, December 2026." },
			{ type: "chips", title: "The channels that worked together", items: ["Paid search", "Display", "Paid social", "Disaster response campaigns", "Creative storytelling"] },
		],
	},
	challenge: {
		title: "Reach people who had never heard of Water Mission",
		lead: "Growth had to come quickly, and it had to last. Here is how each need was met.",
		beforeLabel: "The need",
		afterLabel: "The answer",
		rows: [
			{ before: "Reach like-minded people new to the brand", after: "Precise targeting across three paid channels" },
			{ before: "Act while a disaster has people's attention", after: "Campaigns ready to launch in real time" },
			{ before: "Turn first gifts into lasting support", after: "Funnels that lead from acquisition to retention" },
		],
	},
	approach: {
		title: "Five parts of one engine",
		lead: "Targeting, timing and storytelling were planned together.",
		chapters: [
			{
				title: "Meet people where they are",
				lead: "Paid media ran across the places likely donors already spend time.",
				side: { type: "lanes", lanes: [
					{ from: "Looking for a way to help", to: "Search", text: "Show up with an answer" },
					{ from: "Reading and browsing", to: "Display", text: "Build recognition" },
					{ from: "Catching up with friends", to: "Social", text: "Tell the story" },
				] },
			},
			{
				title: "Ready when disaster strikes",
				lead: "Set protocols meant campaigns could go live while people were asking how to help.",
				side: { type: "tiles", items: [
					{ title: "Prepared", text: "Protocols in place beforehand" },
					{ title: "Real-time", text: "Campaigns launch during the event" },
				] },
				below: [{ type: "flow", title: "From news to new donor", steps: [
					{ title: "A disaster happens", text: "People look for ways to help" },
					{ title: "Campaign goes live", text: "Following a set protocol" },
					{ title: "A donor gives", text: "Often for the first time" },
					{ title: "The story continues", text: "Into a long-term relationship" },
				] }],
			},
			{
				title: "Find the right people",
				lead: "Audience segments pointed the budget at the people most likely to care.",
				side: { type: "photo", shot: { width: 1400, height: 934, src: "/images/cs-water-mission-growth.webp", alt: "Volunteers loading boxes of supplies" } },
			},
			{
				title: "Tell a story worth acting on",
				lead: "Creative was made for digital and designed to move people from interest to a gift.",
				side: { type: "chips", title: "What the creative had to do", items: ["Introduce the mission", "Show the need", "Make giving easy", "Feel the same on every channel"] },
			},
			{
				title: "Keep the donors you win",
				lead: "Acquisition fed straight into retention, so a first gift could be the start of something.",
				side: { type: "browser", shot: { ...page, src: "/images/cs-water-mission-monthly.webp", alt: "Water Mission's Give Monthly page", url: "watermission.org/join-us/give-monthly" }, caption: "Monthly giving on Water Mission's own site." },
			},
		],
	},
	results: {
		title: "A record for new donors",
		lead: "Digital became a primary engine for growth, and disaster response campaigns now feed lasting donor relationships.",
		shipped: ["Record new donor acquisition", "Search, display and social campaigns", "Real-time response protocols", "Audience segmentation", "Creative built for digital", "Acquisition-to-retention funnels"],
	},
};
