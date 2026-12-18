import type { Story } from "../caseStudyStories";

const page = { width: 1600, height: 1000 };

export const trailLife: Story = {
	glance: [
		{ label: "The question", title: "How do we reach more boys?", text: "Demand was strong. The sales, CRM and online store systems behind it needed to work together." },
		{ label: "What was done", title: "A full assessment", text: "Ninestone Partners, from Ascend's partner network, mapped the journeys and reviewed all three systems." },
		{ label: "What changed", title: "One clear roadmap", text: "Leadership has a ranked action plan and a choice of paths to carry it out." },
	],
	organization: {
		title: "A national movement with a goal for 2031",
		paragraphs: [
			"Trail Life USA is a Christian outdoor adventure, character and leadership organization for boys, with troops chartered by local churches.",
			"Its North Star: a troop within 30 miles of 90% of boys in the U.S. by June 30, 2031.",
		],
		blocks: [
			{ type: "figures", items: [
				{ value: "90%", label: "Of boys in the U.S." },
				{ value: "30 miles", label: "Or less to the nearest troop" },
				{ value: "2031", label: "The target year" },
			], note: "Trail Life USA's stated North Star." },
			{ type: "browser", shot: { ...page, src: "/images/cs-trail-life-find.webp", alt: "Trail Life USA's Find a Troop page, with a map of troops across the United States", url: "traillifeusa.com/find-a-troop" }, caption: "Trail Life's own troop finder, December 2026." },
		],
	},
	challenge: {
		title: "Plenty of demand, and room to capture more of it",
		lead: "The engagement looked for the places where closer alignment would help most.",
		beforeLabel: "The opportunity",
		afterLabel: "What the plan addresses",
		rows: [
			{ before: "Parents and pastors need different conversations", after: "A journey map for each buyer" },
			{ before: "Records follow people, not churches", after: "A church-level view in the CRM" },
			{ before: "Parent interest is hard to tie to a new charter", after: "Clearer tracking from interest to charter" },
			{ before: "Troop searches don't all become leads", after: "Searches routed into the CRM" },
			{ before: "New troops need support in their first year", after: "A year-one retention framework" },
			{ before: "The online store stands apart", after: "A store connected to the CRM and member data" },
		],
	},
	approach: {
		title: "Listen, map, review, align",
		lead: "Ninestone Partners led this Phase 1 assessment, directed by Alex Polamero and Dr. Tom Tonkin.",
		chapters: [
			{
				title: "Start with the people",
				lead: "Interviews covered Trail Life staff, regional volunteers and current families.",
				points: ["The same patterns were confirmed by the tenth interview"],
				side: { type: "figures", items: [{ value: "12", label: "Stakeholder interviews" }, { value: "16 hours", label: "Of conversation" }] },
			},
			{
				title: "Map the journeys",
				lead: "The team traced how parents and pastors arrive, how sales responds, and what happens after a church signs on.",
				side: { type: "browser", shot: { ...page, src: "/images/cs-trail-life-start.webp", alt: "Trail Life USA's Start a Troop page, showing a man teaching a boy archery", url: "traillifeusa.com/start-a-troop" }, caption: "Where a pastor's journey often begins: Trail Life's own Start a Troop page." },
				below: [{ type: "lanes", lanes: [
					{ from: "Buyers", to: "Parent and Pastor", text: "Two different decisions" },
					{ from: "Sales", to: "Inbound, Sales Architecture, Field Bridge", text: "Three sales motions" },
					{ from: "After the charter", to: "Life as a troop", text: "What operating looks like" },
				] }],
			},
			{
				title: "Review the CRM",
				lead: "Sales, service and revenue operations were reviewed together, with the fixes put in order.",
				side: { type: "chips", title: "What the CRM plan covers", items: ["Sales", "Service", "Revenue operations", "Church-level records", "Pipeline visibility", "Forecasting"] },
			},
			{
				title: "Audit the online store",
				lead: "The storefront was measured on how well it works, sells and gets found.",
				side: { type: "tiles", items: [
					{ title: "Performance", text: "Technical health and speed" },
					{ title: "Experience", text: "How easy it is to shop" },
					{ title: "Conversion", text: "Turning visits into orders" },
					{ title: "Discovery", text: "SEO and readiness for AI" },
				] },
			},
			{
				title: "Bring it together",
				lead: "All three reviews pointed to the same places to align, so they became one plan.",
				side: { type: "lanes", lanes: [
					{ from: "Sales", to: "One plan", text: "Segments and sequence" },
					{ from: "CRM", to: "One plan", text: "One view of the pipeline" },
					{ from: "Online store", to: "One plan", text: "Connected customer data" },
				] },
				below: [{ type: "flow", title: "From assessment to action", steps: [
					{ title: "Assess", text: "Interviews, journeys and system reviews" },
					{ title: "Prioritize", text: "Seven work packages, ranked" },
					{ title: "Choose a path", text: "Phase 2 options for pace and scope" },
				] }],
			},
		],
	},
	results: {
		title: "A roadmap ready for a decision",
		lead: "Phase 1 gave Trail Life's leaders a clear picture of their revenue systems and a ranked plan for serving more of the families already looking for them.",
		shipped: ["Buyer and sales journey maps", "CRM optimization plan", "E-commerce audit", "Phased store roadmap", "Unified alignment plan", "Ranked action matrix"],
	},
};
