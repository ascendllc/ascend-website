import type { Story } from "../caseStudyStories";

export const visionFund: Story = {
	glance: [
		{ label: "The problem", title: "Many names, one mission", text: "Microfinance institutions in 30+ countries each carried their own brand." },
		{ label: "What we built", title: "One brand system", text: "A shared identity with room for local markets, plus the rules and tools to keep it consistent." },
		{ label: "What changed", title: "A network you can see", text: "Donors, partners and boards now recognize one global organization." },
	],
	organization: {
		title: "Small loans, global reach",
		paragraphs: [
			"VisionFund International is a global network of microfinance institutions serving families and entrepreneurs.",
			"Brad Stave led the work to bring that network together under one brand.",
		],
		blocks: [
			{ type: "browser", shot: { width: 1600, height: 1000, src: "/images/cs-visionfund-home.webp", alt: "VisionFund home page, with the words We enable clients to build better futures", url: "visionfund.org" }, caption: "VisionFund's own website, December 2026." },
			{ type: "unify", count: 30, from: "30+ separately branded institutions", to: "VisionFund", text: "One global identity" },
		],
	},
	challenge: {
		title: "Too many brands to see the whole",
		lead: "A patchwork of names and logos hid how big the organization really was.",
		rows: [
			{ before: "Brand equity split across many names", after: "One recognizable identity" },
			{ before: "A different experience in every region", after: "A consistent system that flexes locally" },
			{ before: "Harder fundraising and partnerships", after: "Stronger donor confidence" },
			{ before: "Global scale that was hard to see", after: "One story told across markets" },
			{ before: "No shared rules for the brand", after: "Governance, training and toolkits" },
		],
	},
	approach: {
		title: "Country by country, to one brand",
		lead: "Strategy and on-the-ground conversations moved together, so every market had a voice.",
		chapters: [
			{
				title: "Listen first",
				lead: "Discovery with country offices showed where people saw the brand differently.",
				side: { type: "figures", items: [{ value: "30+", label: "Country offices in the discovery work" }] },
			},
			{
				title: "Design for global and local",
				lead: "The new brand architecture keeps one identity while leaving room for each market.",
				side: { type: "tiles", items: [
					{ title: "Global", text: "One identity everywhere" },
					{ title: "Local", text: "Room for each market" },
				] },
			},
			{
				title: "Win agreement, then roll out",
				lead: "Boards and leaders signed on through a structured rollout.",
				side: { type: "figures", items: [{ value: "100%", label: "Board alignment achieved" }] },
				below: [{ type: "flow", title: "How the rollout worked", steps: [
					{ title: "Discover", text: "Map how each market sees the brand" },
					{ title: "Design", text: "Build the shared system" },
					{ title: "Align", text: "Bring leaders and boards on board" },
					{ title: "Roll out", text: "Country by country" },
				] }],
			},
			{
				title: "Keep it consistent",
				lead: "Governance and compliance tools protect the brand after launch.",
				side: { type: "photo", shot: { width: 1400, height: 934, src: "/images/cs-visionfund.webp", alt: "Smiling children reaching toward the camera" } },
			},
			{
				title: "Equip local teams",
				lead: "Marketing teams in each country got what they needed to use the brand well.",
				side: { type: "chips", title: "What teams received", items: ["Brand training", "Toolkits", "Governance framework", "Compliance tools"] },
			},
		],
	},
	results: {
		title: "One name, recognized around the world",
		lead: "VisionFund's network now stands under a single identity, with a governance model built to support its growth.",
		shipped: ["One global identity", "Scalable brand architecture", "Full board alignment", "Brand governance model", "Training for local teams", "Toolkits for every market"],
	},
};
