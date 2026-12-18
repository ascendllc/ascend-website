import type { Story } from "../caseStudyStories";

const page = { width: 1600, height: 1000 };
const photo = { width: 1200, height: 800 };
const phone = { width: 640, height: 1385 };

export const alpineVertical: Story = {
	glance: [
		{ label: "The problem", title: "A plane that hasn't flown", text: "Alpine Vertical needed reservations and market confidence, with no finished brand and nothing live." },
		{ label: "What we built", title: "Brand, site and plan", text: "A locked visual identity, a full website with tested reservations, and a channel plan for five audiences." },
		{ label: "What changed", title: "Open for reservations", text: "Buyers can join the Founders List today, and every spec is labeled as a target." },
	],
	organization: {
		title: "The adventure begins where the runway ends",
		paragraphs: [
			"Alpine Vertical is developing Raven, a hybrid VTOL aircraft that takes off and lands without a runway and cruises like a fixed-wing plane.",
			"One site speaks to five audiences: recreational pilots, personal owners, wildfire evacuation operators, EMS providers and flight schools.",
		],
		blocks: [
			{
				type: "figures",
				items: [
					{ value: "330 NM", label: "Target range" },
					{ value: "140 MPH", label: "Target cruise speed" },
					{ value: "0", label: "Runway required" },
				],
				note: "Raven is in active development. Specifications are engineering targets subject to revision.",
				noteHref: "https://alpine-vertical.com/raven",
			},
			{ type: "browser", shot: { ...page, src: "/images/cs-alpine-raven.webp", alt: "The Raven aircraft page, with the aircraft over a beach and its target specifications below", url: "alpine-vertical.com/raven" } },
		],
	},
	challenge: {
		title: "Sell the vision without overpromising",
		lead: "The usual product-launch shortcuts were off the table. Here is what had to change.",
		rows: [
			{ before: "No finished visual identity or tone of voice", after: "A locked brand system and voice guide" },
			{ before: "Nothing live to take a reservation", after: "A tested Founders List with a refundable deposit" },
			{ before: "Five audiences with almost no media in common", after: "A channel slate and a landing page for each" },
			{ before: "No standard wording for specs and renders", after: "One disclaimer next to the specs, sitewide" },
			{ before: "No plan to bring in traffic", after: "45 channels audited and narrowed to a working set" },
		],
	},
	approach: {
		title: "Seven moves, three sign-offs",
		lead: "Brand came first, so no page was built on assets that would change later.",
		chapters: [
			{
				title: "Lock the brand first",
				lead: "Logo, color, type and voice were settled before the site build could finish.",
				points: ["A complete visual system", "A tone-of-voice guide", "Set wording for renders, target specs and development stage"],
				side: { type: "phones", shots: [
					{ ...phone, src: "/images/cs-alpine-phone-home.webp", alt: "Alpine Vertical home page on a phone, with the Raven name over the aircraft in a jungle clearing" },
					{ ...phone, src: "/images/cs-alpine-phone-recreation.webp", alt: "The Recreation and Personal page on a phone, with the development notice under the photo" },
				] },
			},
			{
				title: "A full site, honest on every page",
				lead: "Ten pages cover the aircraft, its uses, the company and how Raven is being developed.",
				points: ["Every page carries the same development notice", "A link leads to the public development roadmap"],
				side: { type: "browser", shot: { ...page, src: "/images/cs-alpine-safety.webp", alt: "The Development and Safety page, titled Rigorous Execution, with the development notice", url: "alpine-vertical.com/development-and-safety" } },
			},
			{
				title: "A page for every mission",
				lead: "Each use case has its own page and its own pitch, so visitors land somewhere built for them.",
				side: { type: "browser", shot: { ...page, src: "/images/cs-alpine-recreation.webp", alt: "The Recreation and Personal use-case page, with Raven flying over a river valley", url: "alpine-vertical.com/use-cases/recreation" } },
				below: [
					{
						type: "gallery",
						items: [
							{ shot: { ...photo, src: "/images/cs-alpine-render-recreation.webp", alt: "Render of Raven over a river valley" }, title: "Recreation & Personal", text: "Cross-country reach: a 330 NM target range" },
							{ shot: { ...photo, src: "/images/cs-alpine-render-evacuation.webp", alt: "Render of Raven banking over mountains" }, title: "Evacuation", text: "Response time: a 140 MPH target cruise" },
							{ shot: { ...photo, src: "/images/cs-alpine-render-ems.webp", alt: "Render of Raven over snowy peaks" }, title: "EMS", text: "A lower target cost per flight hour than rotorcraft" },
							{ shot: { ...photo, src: "/images/cs-alpine-render-training.webp", alt: "Render of Raven seen from above" }, title: "Training", text: "A modern aircraft for the next generation of pilots" },
						],
						note: "Concept renders from alpine-vertical.com. Specifications are engineering targets subject to revision.",
					},
				],
			},
			{
				title: "Reservations, tested end to end",
				lead: "The Founders List went live only after its deposit and refund terms were reviewed and signed off.",
				points: ["Fully refundable deposit", "No obligation to purchase", "An FAQ on what the deposit does and doesn't commit you to"],
				side: { type: "tiles", items: [
					{ title: "Refundable", text: "The full deposit comes back" },
					{ title: "No obligation", text: "Reserving is not buying" },
					{ title: "Reviewed", text: "Terms signed off before launch" },
					{ title: "Tested", text: "The whole path, start to finish" },
				] },
			},
			{
				title: "Find where each audience gathers",
				lead: "A backcountry pilot and a wildfire agency don't read the same things, so the plan was built one audience at a time.",
				points: ["Audited publications, groups and forums", "Narrowed to one publication and two communities per audience"],
				side: {
					type: "squares",
					title: "45 channels audited",
					groups: [
						{ label: "Facebook groups and forums", value: 30, color: "#364abf" },
						{ label: "Aviation and community publications", value: 15, color: "#d1390a" },
					],
					note: "Each square is one channel Ascend reviewed.",
				},
				below: [{ type: "lanes", lanes: [
					{ from: "Recreation and personal pilots", to: "Backcountry and general aviation", text: "Publications and pilot communities" },
					{ from: "Evacuation operators", to: "Wildland fire and rescue aviation", text: "Industry channels" },
					{ from: "EMS providers", to: "Flight medicine and air ambulance", text: "Professional networks" },
					{ from: "Flight schools", to: "Instructors and student pilots", text: "Training publications" },
				] }],
			},
			{
				title: "Check every claim",
				lead: "Every page that takes a reservation was held to the same transparency standard before it was published.",
				side: { type: "tiles", items: [
					{ title: "Stage", text: "Development status stated plainly" },
					{ title: "Specs", text: "Labeled as targets everywhere" },
					{ title: "Deposits", text: "Terms written out in the FAQ" },
					{ title: "Data room", text: "Technical files open on request" },
				] },
			},
			{
				title: "Nothing moves without a yes",
				lead: "Each stage needed Alpine Vertical's written go-ahead before the next one began.",
				side: { type: "chips", title: "What each review covered", items: ["Wording", "Legal terms", "Design", "Brand", "Final walkthrough"] },
				below: [{ type: "flow", title: "Three checkpoints to launch", steps: [
					{ title: "Content and legal", text: "Claims, specs and deposit terms" },
					{ title: "Design and brand", text: "Every page against the brand system" },
					{ title: "Pre-launch walkthrough", text: "The full site, together, before going live" },
				] }],
			},
		],
	},
	results: {
		title: "Live, and ready to take reservations",
		lead: "The full Alpine Vertical site is live, with a tested path from first visit to the Founders List and a page ready for each audience's traffic.",
		shipped: ["Brand identity and voice guide", "The Raven aircraft page", "Four use-case pages", "Development & Safety page", "Founders List reservations", "A channel slate for every audience"],
		tracking: { lead: "These are the measures Ascend and Alpine Vertical set at the start.", items: ["Reservation and waitlist growth", "Conversion by use case", "Cost per reservation by channel", "Traffic and engagement by use case"] },
	},
};
