import type { Story } from "../caseStudyStories";

export const sensient: Story = {
	glance: [
		{ label: "The goal", title: "From broad to precise", text: "Sensient's marketers wanted to focus on the right accounts and work more closely with sales." },
		{ label: "What we built", title: "A custom masterclass", text: "90 minutes of hands-on Account-Based Marketing (ABM) training, built around Sensient's own markets." },
		{ label: "What changed", title: "A shared playbook", text: "The team left with one language, ready-to-use tools and a recording for every new hire." },
	],
	organization: {
		title: "The colors, flavors and ingredients behind famous brands",
		paragraphs: [
			"Sensient Technologies is a global maker of colors, flavors and specialty ingredients, founded in 1882 and based in Milwaukee, Wisconsin.",
			"Its customers include some of the world's best-known consumer and industrial brands.",
		],
		blocks: [
			{ type: "browser", shot: { width: 1600, height: 1000, src: "/images/cs-sensient-home.webp", alt: "Sensient Technologies home page, with links to colors, flavors and extracts", url: "sensient.com" }, caption: "Sensient's own website, December 2026." },
			{ type: "chips", title: "Industries Sensient serves", items: ["Food", "Beverage", "Pharmaceutical", "Nutraceutical", "Cosmetic", "Personal care"] },
		],
	},
	challenge: {
		title: "Training the team could use the next day",
		lead: "Sensient did not want a generic session. Here is what it asked for, and what it got.",
		beforeLabel: "What Sensient needed",
		afterLabel: "What Ascend delivered",
		rows: [
			{ before: "A shared understanding of modern B2B and ABM", after: "The full ABM lifecycle, start to finish" },
			{ before: "Examples from its own markets, not theory", after: "Every exercise tailored to Sensient" },
			{ before: "A shift from lead volume to the right accounts", after: "Hands-on account prioritization" },
			{ before: "Tools to use right away", after: "Worksheet, template, playbook and dashboard" },
			{ before: "Something new hires could use too", after: "A recording organized in chapters" },
		],
	},
	approach: {
		title: "Learn it, then do it",
		lead: "Brad Stave designed and led the session around Ninestone's Progression of Performance™ framework.",
		chapters: [
			{
				title: "Four stages, one session",
				lead: "Each stage moved the team from understanding an idea to using it with confidence.",
				side: { type: "figures", items: [{ value: "90 min", label: "Of live, interactive training" }, { value: "4", label: "Stages, from learning to performing" }] },
				below: [{ type: "flow", title: "Progression of Performance™", steps: [
					{ title: "Learn", text: "The ideas behind ABM" },
					{ title: "Practice", text: "Try them in group exercises" },
					{ title: "Rehearse", text: "Apply them in a low-risk setting" },
					{ title: "Perform", text: "Take them back to the job" },
				] }],
			},
			{
				title: "Built around Sensient",
				lead: "Every framework, example and exercise used the team's own markets, portfolio and customers.",
				side: { type: "photo", shot: { width: 1400, height: 934, src: "/images/cs-sensient.webp", alt: "A Sensient building lit up at dusk" } },
			},
			{
				title: "The full ABM lifecycle",
				lead: "The session covered each step, from choosing accounts to measuring the results.",
				side: { type: "chips", title: "What the session covered", items: ["B2B and ABM fundamentals", "Ideal Customer Profile", "Target account lists", "Playbooks", "Multi-channel campaigns", "Metrics"] },
			},
			{
				title: "Practice, not just listening",
				lead: "Live group exercises ran through every stage.",
				side: { type: "tiles", items: [
					{ title: "Define", text: "The Ideal Customer Profile" },
					{ title: "Prioritize", text: "Accounts, with a matrix" },
					{ title: "Plan", text: "A playbook for outreach" },
					{ title: "Design", text: "A mini-campaign" },
				] },
			},
			{
				title: "Tools to take back to work",
				lead: "Everyone left with materials they could use right away.",
				points: ["ICP worksheet", "ABM campaign template", "Exercise playbook", "Metrics dashboard with an action tracker", "A copy of ABM is B2B by Sangram Vajre and Eric Spett"],
				side: { type: "figures", items: [{ value: "6+", label: "Practical tools and templates" }] },
			},
			{
				title: "Training that keeps working",
				lead: "The recording is split into chapters that follow the four stages, so new team members start from the same place.",
				side: { type: "lanes", lanes: [
					{ from: "Live session", to: "Recording", text: "The full masterclass" },
					{ from: "Recording", to: "Chapters", text: "Matched to the four stages" },
					{ from: "Chapters", to: "Onboarding", text: "For every future hire" },
				] },
			},
		],
	},
	results: {
		title: "One language for marketing and sales",
		lead: "Sensient's team is set up to move from broad-reach marketing to focused campaigns for high-value accounts.",
		shipped: ["90-minute custom masterclass", "Account prioritization approach", "ICP worksheet", "Campaign template", "Metrics dashboard", "Recorded onboarding resource"],
	},
};
