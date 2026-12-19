/**
 * Visual versions of case studies. When a slug has an entry here, the case study page shows this
 * (short copy, images and infographics) in place of the plain text sections. The long-form copy in
 * caseStudies.ts still feeds llms-full.txt, the Resources card and structured data.
 *
 * Every number here must be traceable: to the case study brief, or to the client's live site.
 */
import { alpineVertical } from "./stories/alpine-vertical";
import { ashdonGolf } from "./stories/ashdon-golf";
import { eventGrizzly } from "./stories/eventgrizzly";
import { sensient } from "./stories/sensient";
import { trailLife } from "./stories/trail-life";
import { visionFund } from "./stories/visionfund";
import { waterMissionDigital, waterMissionGrowth } from "./stories/water-mission";
import { zones } from "./stories/zones";

export interface Shot {
	src: string;
	alt: string;
	width: number;
	height: number;
	/** Address shown in the browser bar. */
	url?: string;
}

export type Block =
	| { type: "browser"; shot: Shot; caption?: string }
	| { type: "phones"; shots: Shot[]; caption?: string }
	| { type: "figures"; items: { value: string; label: string }[]; note?: string; noteHref?: string }
	| { type: "photo"; shot: Shot; caption?: string }
	| { type: "gallery"; items: { shot: Shot; title: string; text: string }[]; note?: string }
	/** prefix and suffix are added to every value, such as "+" and "%". */
	| { type: "bars"; title: string; items: { label: string; value: number }[]; prefix?: string; suffix?: string; note?: string }
	/** Percentage growth, one tile for each measure. */
	| { type: "growth"; title: string; text: string; items: { label: string; percent: number }[]; note: string }
	/** Many separate things becoming one. */
	| { type: "unify"; count: number; from: string; to: string; text: string }
	| { type: "squares"; title: string; groups: { label: string; value: number; color: string }[]; note?: string }
	| { type: "flow"; title?: string; steps: { title: string; text: string }[] }
	| { type: "lanes"; lanes: { from: string; to: string; text: string }[] }
	| { type: "redirect"; from: string; to: string; code: string; text: string }
	| { type: "chips"; title: string; items: string[] }
	| { type: "tiles"; items: { title: string; text: string }[] };

export interface Chapter {
	title: string;
	lead: string;
	points?: string[];
	/** Sits beside the text on desktop. */
	side: Block;
	/** Full width, under the text and side block. */
	below?: Block[];
}

export interface Story {
	glance: { label: string; title: string; text: string }[];
	organization: {
		title: string;
		paragraphs: string[];
		portrait?: Shot & { name: string; role: string };
		blocks: Block[];
	};
	/** beforeLabel and afterLabel default to "Before" and "Now". */
	challenge: { title: string; lead: string; beforeLabel?: string; afterLabel?: string; rows: { before: string; after: string }[] };
	approach: { title: string; lead: string; chapters: Chapter[] };
	results: {
		title: string;
		lead: string;
		blocks?: Block[];
		shipped: string[];
		/** For work that is still being measured. */
		tracking?: { lead: string; items: string[] };
	};
}

export const caseStudyStories: Record<string, Story> = {
	"alpine-vertical": alpineVertical,
	"ashdon-golf-brand-rebuild": ashdonGolf,
	eventgrizzly: eventGrizzly,
	"sensient-technologies": sensient,
	"trail-life-usa": trailLife,
	visionfund: visionFund,
	"water-mission-growth": waterMissionGrowth,
	"water-mission-digital": waterMissionDigital,
	zones,
	"true-north-cre": {
		glance: [
			{
				label: "The problem",
				title: "A template site",
				text: "It looked like every other broker's site, hid the track record and left leads to be retyped by hand.",
			},
			{
				label: "What we built",
				title: "A custom platform",
				text: "Website, content system and lead pipeline, designed around how one broker actually works.",
			},
			{
				label: "What changed",
				title: "The proof is up front",
				text: "Every closed sale has its own page, requests go straight to the CRM, and the team publishes on its own.",
			},
		],
		organization: {
			title: "A broker whose business runs on trust and a track record",
			paragraphs: [
				"True North CRE is the multifamily investment sales practice of John Swartz, a broker with Compass Commercial in Los Angeles.",
				"His promise is simple: every owner gets the same depth of analysis, from a single fourplex to a large portfolio.",
			],
			portrait: {
				src: "/images/cs-true-north-john-swartz.webp",
				alt: "John Swartz, Principal of True North CRE",
				width: 480,
				height: 600,
				name: "John Swartz",
				role: "Principal, True North CRE",
			},
			blocks: [
				{
					type: "figures",
					items: [
						{ value: "$435M+", label: "In closed sales" },
						{ value: "1,450+", label: "Apartment units sold" },
						{ value: "145K+ SF", label: "Of development land sold" },
					],
					note: "Career figures published by True North CRE, as of November 2026.",
					noteHref: "https://truenorthmultifamily.com/facts/",
				},
				{
					type: "bars",
					title: "Most of the apartment buildings John has sold are small: 47 of 68 had 10 units or fewer",
					items: [
						{ label: "1 to 4 units", value: 12 },
						{ label: "5 to 10 units", value: 35 },
						{ label: "11 to 20 units", value: 12 },
						{ label: "21 or more units", value: 9 },
					],
					note: "Closed apartment building sales by size, counted from the 85 sales on truenorthmultifamily.com, December 2026.",
				},
			],
		},
		challenge: {
			title: "The old site hid the one thing that sells a broker",
			lead: "John's previous site ran on a real estate template platform. Here is what had to change.",
			rows: [
				{ before: "Closed sales were hard to find and impossible to browse", after: "85 closed sales, each with its own page" },
				{ before: "The valuation form asked for a phone number before the building", after: "It starts with the building's address" },
				{ before: "Leads were retyped by hand", after: "Requests go straight into the CRM" },
				{ before: "Every content change waited on the template vendor", after: "The team publishes in about a minute" },
				{ before: "Years of links sat on the old domain", after: "Every old URL redirects to its match" },
				{ before: "Search and AI tools had little to go on", after: "Structured facts, sales and market pages" },
			],
		},
		approach: {
			title: "Seven moves, one platform",
			lead: "Ascend worked from John's own design direction and built it around the way he works.",
			chapters: [
				{
					title: "Track record first",
					lead: "The proof does the selling, so it got the most room on the site.",
					points: [
						"A dedicated page for every sale: price, units, building size and price per unit",
						"Filters for neighborhood, property type and number of units",
						"A \"Value a building like this\" button on the sale page",
					],
					side: {
						type: "browser",
						shot: {
							src: "/images/cs-true-north-sales-grid.webp",
							alt: "The Closed Sales page with filters for neighborhood, type and units above cards for each sold building",
							width: 1600,
							height: 1000,
							url: "truenorthmultifamily.com/past-sales",
						},
					},
					below: [
						{
							type: "squares",
							title: "85 sales, 85 pages",
							groups: [
								{ label: "Apartment buildings", value: 68, color: "#364abf" },
								{ label: "Development sites", value: 15, color: "#d1390a" },
								{ label: "Retail", value: 2, color: "#1f8a70" },
							],
							note: "Each square is one closed sale with its own page. Counted from the live site, December 2026.",
						},
						{
							type: "browser",
							shot: {
								src: "/images/cs-true-north-sale-page.webp",
								alt: "The sale page for 8403 Blackburn Ave in Beverly Grove, showing a $12,100,000 price, 30 units and price per unit",
								width: 1600,
								height: 1000,
								url: "truenorthmultifamily.com/past-sales/8403-blackburn-ave",
							},
						},
					],
				},
				{
					title: "A valuation request in about 60 seconds",
					lead: "Owners start with the building, not their phone number.",
					points: [
						"Google Places fills in the address as they type",
						"The rent roll can come now or later",
						"Ascend gets an alert if a lead ever fails to arrive",
					],
					side: {
						type: "phones",
						shots: [
							{ src: "/images/cs-true-north-phone-home.webp", alt: "True North CRE home page on a phone, with a field for the building's address", width: 640, height: 1385 },
							{ src: "/images/cs-true-north-phone-valuation.webp", alt: "The valuation request page on a phone", width: 640, height: 1385 },
						],
					},
					below: [
						{
							type: "flow",
							title: "From address to CRM",
							steps: [
								{ title: "Type the address", text: "Right on the home page" },
								{ title: "Pick the match", text: "Google Places completes it" },
								{ title: "Add the details", text: "Contact, units and timing" },
								{ title: "John has the lead", text: "In Follow Up Boss, property attached" },
							],
						},
					],
				},
				{
					title: "A content system he owns",
					lead: "A custom Sanity CMS, modeled on John's business, with fields that match how he talks about a deal.",
					points: ["No developer needed", "No support ticket", "Changes go live in about a minute"],
					side: {
						type: "browser",
						shot: {
							src: "/images/cs-true-north-cms.webp",
							alt: "The Sanity content editor built for True North CRE, open on the sale record for 12770 Caswell Ave",
							width: 1200,
							height: 652,
							url: "truenorthmultifamily.com/studio",
						},
					},
					below: [
						{
							type: "chips",
							title: "What the team can edit on its own",
							items: ["Sales", "Listings", "People", "Testimonials", "FAQs", "Services", "Recognition", "Market Reports", "Seller's Guide", "Buyer's Guide", "Neighborhoods", "Insights"],
						},
					],
				},
				{
					title: "Connected lead systems",
					lead: "Every form now lands in the tool John already uses. Nobody retypes anything.",
					points: ["Spam protection on every form", "Separate, confirmed opt-ins for email and text"],
					side: {
						type: "lanes",
						lanes: [
							{ from: "Valuation request", to: "Follow Up Boss", text: "CRM" },
							{ from: "Contact request", to: "Follow Up Boss", text: "CRM" },
							{ from: "Mailing list sign-up", to: "ActiveCampaign", text: "Email and text" },
						],
					},
				},
				{
					title: "Built to be found, by search and by AI",
					lead: "30 neighborhood market pages cover the local apartment market, with the rent and transfer-tax rules that apply there.",
					points: [
						"A facts page with figures, definitions and dates",
						"An llms.txt file and structured data for Google, ChatGPT and Perplexity",
						"Unique titles and descriptions on every sale and market page",
					],
					side: {
						type: "browser",
						shot: {
							src: "/images/cs-true-north-market-page.webp",
							alt: "The Santa Monica market page, titled Selling an Apartment Building in Santa Monica",
							width: 1600,
							height: 1000,
							url: "truenorthmultifamily.com/markets/santa-monica",
						},
					},
					below: [
						{
							type: "bars",
							title: "30 market pages, led by the Westside and Central Los Angeles",
							items: [
								{ label: "Westside", value: 9 },
								{ label: "Central & Hollywood", value: 9 },
								{ label: "San Fernando Valley", value: 5 },
								{ label: "South Los Angeles", value: 3 },
								{ label: "San Gabriel Valley", value: 3 },
								{ label: "Ventura County", value: 1 },
							],
							note: "Market pages by region, counted from the live site, December 2026.",
						},
					],
				},
				{
					title: "A move without losses",
					lead: "Every page of the old site was mapped to its match on the new one, so links and search history carry over.",
					side: {
						type: "redirect",
						from: "truenorthcrela.com",
						to: "truenorthmultifamily.com",
						code: "301",
						text: "Permanent redirect, page by page",
					},
				},
				{
					title: "Built right",
					lead: "The parts visitors never notice, because they work.",
					side: {
						type: "tiles",
						items: [
							{ title: "Fast", text: "Static pages that load quickly" },
							{ title: "Accessible", text: "An accessibility review before launch" },
							{ title: "Private", text: "Cookie controls that respect choices" },
							{ title: "Tested", text: "Automated tests on every change" },
						],
					},
				},
			],
		},
		results: {
			title: "A site that sells the track record",
			lead: "The new True North CRE site went live on December 7, 2026. Every sale John adds becomes another page that can rank, and another way for an owner to find him.",
			shipped: [
				"85 closed-sale pages",
				"30 neighborhood market pages",
				"Current listings",
				"Valuation requests connected to the CRM",
				"Mailing list connected to ActiveCampaign",
				"A CMS the True North team runs on its own",
			],
			tracking: {
				lead: "The site is new, so results are still coming in. These are the measures Ascend and True North set at the start.",
				items: ["Valuation requests", "Calls from the site", "Mailing list growth", "Search visibility", "Citations in AI answers"],
			},
		},
	},
};
