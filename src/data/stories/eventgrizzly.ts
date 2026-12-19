import type { Story } from "../caseStudyStories";

const page = { width: 1600, height: 1000 };
const phone = { width: 640, height: 1385 };

export const eventGrizzly: Story = {
	glance: [
		{ label: "The problem", title: "Four tools for one party", text: "RSVPs, potluck lists, meal calendars and volunteer shifts usually live in separate products." },
		{ label: "What we built", title: "One robust platform", text: "Web, database, AI, email, text messaging, search and security technology, working as one." },
		{ label: "What changed", title: "One link does it all", text: "Guests reply, claim a dish and pick a shift on one page, without making an account." },
	],
	organization: {
		title: "One link for everything a gathering needs",
		paragraphs: [
			"EventGrizzly is a free web app for organizing gatherings, built and run by Ascend Consulting.",
			"It serves churches, schools, teams, neighborhoods, families and workplaces, with no ads.",
		],
		blocks: [
			{ type: "browser", shot: { width: 900, height: 506, src: "/images/cs-eventgrizzly-work.webp", alt: "An EventGrizzly event page for a fundraising pizza party, with the date, place and an Add to calendar button", url: "eventgrizzly.com" }, caption: "Guests RSVP, claim what to bring and pick a shift on the same page." },
			{ type: "tiles", items: [
				{ title: "RSVP", text: "Yes, no or maybe" },
				{ title: "Bring list", text: "Who brings what" },
				{ title: "Meal schedule", text: "Meals for a family" },
				{ title: "Volunteer shifts", text: "Who helps, and when" },
				{ title: "Gift registry", text: "Lists and links" },
				{ title: "Event chat", text: "Guests talk in one place" },
			] },
		],
	},
	challenge: {
		title: "Stand next to the big names, without cutting corners",
		lead: "A new, free product still had to meet a high bar on privacy, security and the law.",
		beforeLabel: "The hard part",
		afterLabel: "How it was solved",
		rows: [
			{ before: "Four jobs split across separate products", after: "One page built from simple blocks" },
			{ before: "Guests who won't make an account", after: "A name, an email and a private link" },
			{ before: "Home addresses that must stay private", after: "Details stay hidden until someone signs up" },
			{ before: "No revenue to cover AI, email and texts", after: "Every per-use cost capped and measured" },
			{ before: "Email and texts that have to arrive", after: "Authenticated email and carrier-approved texts" },
			{ before: "A brand-new site with no search history", after: "Pages written to answer real questions" },
		],
	},
	approach: {
		title: "Many technologies, one platform",
		lead: "Every change was its own pull request, tested before it could merge.",
		chapters: [
			{
				title: "Spec first, then phases",
				lead: "A full written spec came before any code: the data, every page, the privacy rules and the brand.",
				points: ["Numbered phases", "A log of every change of plan", "A review before each major feature"],
				side: { type: "figures", items: [
					{ value: "214", label: "Pull requests merged" },
					{ value: "393", label: "Commits" },
					{ value: "63", label: "Database migrations" },
				], note: "Counted from the EventGrizzly code repository on December 8, 2026." },
			},
			{
				title: "One link, no guest accounts",
				lead: "Organizers add only the blocks they need. Guests answer in a single step.",
				points: ["One form to RSVP and pick what to bring", "A private link to change a reply later"],
				side: { type: "phones", shots: [
					{ ...phone, src: "/images/cs-eventgrizzly-phone-home.webp", alt: "EventGrizzly home page on a phone, with a Start your event button" },
					{ ...phone, src: "/images/cs-eventgrizzly-phone-potluck.webp", alt: "The potluck sign-up template on a phone" },
				] },
				below: [{ type: "browser", shot: { width: 1200, height: 652, src: "/images/cs-eventgrizzly-dashboard.webp", alt: "The EventGrizzly organizer dashboard, showing the next step and the event's numbers", url: "eventgrizzly.com/dashboard" }, caption: "The organizer's side: who is coming, what is still needed and what to do next." }],
			},
			{
				title: "Privacy by design",
				lead: "A family receiving meals can share its page without sharing its address with everyone.",
				side: { type: "tiles", items: [
					{ title: "Unlisted", text: "Event pages are private by default" },
					{ title: "Hidden", text: "House numbers wait for a sign-up" },
					{ title: "Simple", text: "One openness choice sets it all" },
					{ title: "Adjustable", text: "Each setting can be fine-tuned" },
				] },
			},
			{
				title: "AI that costs cents",
				lead: "Grizzly George, an AI assistant, answers questions and can interview an organizer to build a draft event.",
				points: ["Daily limits per person", "A hard monthly spending cap", "AI checks that keep spam out of event chat"],
				side: { type: "figures", items: [{ value: "1 to 2¢", label: "AI cost for each event built" }], note: "Built with Claude Haiku." },
			},
			{
				title: "Plan an event from Claude",
				lead: "A connector lets anyone plan, check and manage events from their own Claude. It is listed in Anthropic's connector directory.",
				points: ["21 tools and three levels of access", "Claude can never delete anything", "Publishing or emailing guests takes two steps"],
				side: { type: "browser", shot: { width: 1200, height: 675, src: "/images/cs-eventgrizzly-claude.webp", alt: "Claude planning a neighborhood potluck and saving it as a draft in EventGrizzly", url: "claude.ai" } },
				below: [{ type: "flow", title: "From a chat to a live event", steps: [
					{ title: "Describe it", text: "Tell Claude about the event" },
					{ title: "Get a draft", text: "Claude builds it in EventGrizzly" },
					{ title: "See a preview", text: "Claude shows what will happen" },
					{ title: "Say yes", text: "Only then does it go live" },
				] }],
			},
			{
				title: "Email and texts that arrive",
				lead: "Messages are authenticated, opt-in where they need to be, and easy to stop.",
				side: { type: "lanes", lanes: [
					{ from: "Invitations", to: "Email", text: "With a one-tap Yes" },
					{ from: "Reminders", to: "Email and text", text: "Texts are opt-in" },
					{ from: "Unsubscribe or STOP", to: "Honored automatically", text: "Signed links and STOP handling" },
				] },
			},
			{
				title: "Built to be found, by search and by AI",
				lead: "Pages open with a direct answer, then back it up with an FAQ and structured data.",
				side: { type: "browser", shot: { ...page, src: "/images/cs-eventgrizzly-templates.webp", alt: "The EventGrizzly template library, with a search box for what you are planning", url: "eventgrizzly.com/templates" } },
				below: [{ type: "bars", title: "Most of the 158 pages are templates people can start from", items: [
					{ label: "Event templates", value: 97 },
					{ label: "Help center articles", value: 20 },
					{ label: "Planning guides", value: 15 },
				], note: "Counted on December 8, 2026. The rest are features, comparisons and other pages." }],
			},
			{
				title: "Engineered to last",
				lead: "Nothing merges unless every test passes. An attorney reviewed the Terms and Privacy Policy.",
				points: ["Passwordless sign-in and signed links", "Rate limits and bot protection", "Browser tests and color-contrast checks"],
				side: { type: "figures", items: [{ value: "1,400+", label: "Automated tests on every change" }] },
				below: [{ type: "chips", title: "The technology working together", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Postgres on Neon", "Drizzle", "Vercel", "Resend", "Telnyx", "Claude API", "Model Context Protocol", "OAuth 2.1"] }],
			},
		],
	},
	results: {
		title: "A complete production platform",
		lead: "EventGrizzly launched publicly on December 7, 2026. The Claude connector opened to every organizer the next day.",
		blocks: [{
			type: "growth",
			title: "Growing week over week",
			text: "The careful work up front is paying off. Soon after launch, people are creating more events and more guests are replying.",
			items: [
				{ label: "Confirmed sign-ups", percent: 133 },
				{ label: "Yes RSVPs", percent: 100 },
				{ label: "Events created", percent: 75 },
				{ label: "Guests who confirmed their email", percent: 50 },
			],
			note: "Growth in one week, from EventGrizzly's own dashboard, December 2026. Leaves out our demonstration account.",
		}],
		shipped: ["Six event blocks", "97 event templates", "263 cover photos", "AI assistant and event builder", "Email and text reminders", "A connector for Claude"],
		tracking: { lead: "The first weeks are encouraging. These are the measures set at launch, and we keep watching them.", items: ["Events created", "Sign-ups completed", "Organizers who return", "Search and AI visibility", "Mentions in AI answers"] },
	},
};
