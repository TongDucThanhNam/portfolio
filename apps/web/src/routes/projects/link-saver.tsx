import { createFileRoute } from "@tanstack/react-router";

import {
	caseStudyHead,
	DataTable,
	Lead,
	MetaLinks,
} from "@/components/site/CaseStudyParts";
import {
	Figure,
	ProseSection,
	SubpageShell,
} from "@/components/site/SubpageShell";

const SITE = "https://link-saver-web-terasumi.terasumi.workers.dev/";
const CHANGELOG =
	"https://link-saver-web-terasumi.terasumi.workers.dev/changelog";
const IMG = "/images/projects/link-saver";

export const Route = createFileRoute("/projects/link-saver")({
	head: () =>
		caseStudyHead({
			slug: "link-saver",
			title:
				"Link Saver: turning a bookmark list into a searchable knowledge inbox",
			description:
				"Case study: Link Saver, a web app and browser extension that saves pages as clean Markdown, keeps a traceable archive of every version, and makes saved reading searchable by people, AI answers and MCP agents.",
		}),
	component: LinkSaverCaseStudy,
});

const proofRows = [
	[
		"Capture paths",
		"4",
		"Web app, extension popup, context link, selected text",
	],
	["Snapshot formats", "3", "Readable Markdown, plain text, source HTML"],
	["Scoped MCP tools", "7", "Search, read, ask, organise and save"],
	[
		"Portable outputs",
		"5",
		"Single item, collection, JSON, llms.md, full takeout",
	],
];

const releaseRows = [
	[
		"v0.1.0",
		"1 Jun 2026",
		"Accounts and workspaces, saving from web and extension, background extraction, snapshot storage, inbox, library, search, collections, exports",
	],
	[
		"v0.1.1",
		"5 Jun 2026",
		"Reader with summary, highlights and notes side by side; Verified Knowledge page; review queue; API keys",
	],
	[
		"v0.1.2",
		"8 Jun 2026",
		"Shared design tokens in the extension, save-selection button, MCP server with seven tools, signed share links for collections",
	],
];

function LinkSaverCaseStudy() {
	return (
		<SubpageShell
			kicker="Case study · Web app + extension · 2026"
			title={
				<>
					Link Saver<span className="text-rebar">.</span> Save less. Recall
					more.
				</>
			}
			lede={
				<>
					Most bookmark tools are good at saving and bad at bringing anything
					back. Link Saver treats a saved page as the start of a workflow: it
					extracts the page into clean Markdown, keeps a dated copy of what was
					saved, and makes the whole archive searchable by its owner, by AI
					answers that cite their sources and by agents through a small MCP
					server.
				</>
			}
			meta={[
				{ label: "Role", value: "Solo: product, full stack, extension" },
				{
					label: "Stack",
					value: "TanStack Start, React, WXT, tRPC, Better Auth, D1, R2",
				},
				{ label: "Status", value: "Live, early product" },
				{
					label: "Links",
					value: (
						<MetaLinks
							links={[
								{ href: SITE, label: "Live site" },
								{ href: CHANGELOG, label: "Changelog" },
							]}
							note="Source code is private"
						/>
					),
				},
			]}
		>
			<Lead>
				<Figure
					src={`${IMG}/landing-hero.webp`}
					alt="The Link Saver landing page: the headline Save less, Recall more, beside a card showing an arXiv paper being extracted to Markdown, with a progress bar at 64%."
					width={1440}
					height={900}
					caption="The landing page. The card on the right mirrors the real flow: a page is saved, then extracted to Markdown in the background."
					dark
				/>
			</Lead>

			<ProseSection
				id="problem"
				num="01 / The problem"
				title="A graveyard of bookmarks"
			>
				<p>
					Saving a link costs one click, so people save far more than they read.
					Weeks later the list is long, the titles are vague, some pages have
					changed or disappeared, and finding the one article you remember means
					opening tabs one by one. The tool did its job of storing URLs and
					failed at the job that mattered: helping you use what you read.
				</p>
				<p>
					I framed Link Saver around recall instead of storage. Every design
					question became: when someone needs this page again, what will they
					have to work with?
				</p>
			</ProseSection>

			<ProseSection
				id="flow"
				num="02 / The flow"
				title="From a loose tab to a useful memory"
			>
				<ol>
					<li>
						<strong>Capture.</strong> A browser extension, built with WXT, saves
						the current page or the selected text with one click or a keyboard
						shortcut. Pages can also be saved from the web app or a link&apos;s
						context menu.
					</li>
					<li>
						<strong>Extract.</strong> Extraction runs in the background, so
						saving never waits on a slow site. The page becomes a readable
						Markdown document with code blocks, lists and images kept. If
						extraction fails, the item is still saved as a minimal bookmark
						rather than lost.
					</li>
					<li>
						<strong>Organise.</strong> New items land in an inbox. Tags suggest
						ones you have already used, so the vocabulary stays consistent, and
						collections group items into reading lists or research stacks.
					</li>
					<li>
						<strong>Recall.</strong> Full-text search covers titles, content and
						tags, one keyboard shortcut away from anywhere in the app.
					</li>
				</ol>
				<Figure
					src={`${IMG}/capabilities.webp`}
					alt="A section of the Link Saver landing page listing capabilities: save with one click, readable Markdown, smart tags and collections, under a search example that returns three grounded matches."
					width={1440}
					height={900}
					caption="Capabilities as presented on the live site. Above them, a search returns a saved page, a highlight and an AI answer built from two saved sources."
				/>
			</ProseSection>

			<ProseSection
				id="provenance"
				num="03 / Provenance"
				title="A saved page you can still trust later"
			>
				<p>
					Web pages change. An article is edited, a product page is replaced, a
					paper gets a new version. If a knowledge base only stores the link, it
					quietly drifts away from what you actually read.
				</p>
				<p>
					Link Saver stores snapshots separately from the metadata. Item
					records, tags and collections live in a relational database
					(Cloudflare D1), while archived snapshots live in object storage
					(Cloudflare R2). Every archived version records its source URL, the
					time it was fetched and a hash of its content, so two versions can be
					told apart and an answer can point to the exact copy it used. Each
					snapshot is kept as readable Markdown, plain text and the original
					HTML.
				</p>
				<p>
					That provenance is what makes the AI features honest. Summaries and
					questions about your library are grounded in saved sources and cite
					them, and the reader shows the summary next to your own highlights and
					notes. A search result is evidence you can open, not a confident
					sentence from nowhere.
				</p>
			</ProseSection>

			<ProseSection
				id="agents"
				num="04 / Agents and exports"
				title="Your reading, available to your tools"
			>
				<p>
					A personal archive becomes much more useful when other tools can read
					it. Link Saver exposes a small MCP server with seven scoped tools for
					searching, reading, asking, organising and saving, so an AI assistant
					can look things up in your library instead of the open web. Access
					goes through API keys that the user manages in the app&apos;s
					settings.
				</p>
				<p>
					Leaving is designed in as well. An item, a collection or the whole
					workspace can be exported as Markdown, JSON or <code>llms.md</code>, a
					format meant to be pasted into a language model as context.
					Collections can also be published through signed share links.
				</p>
			</ProseSection>

			<ProseSection
				id="proof"
				num="05 / Measuring an early product"
				title="No invented numbers"
			>
				<p>
					Link Saver is early, and I did not want its landing page to borrow
					credibility from user counts or growth charts it does not have.
					Instead it lists what the product can verifiably do today:
				</p>
				<DataTable
					caption="Capabilities stated on the live site"
					head={["Measure", "Count", "What it covers"]}
					rows={proofRows}
					wide
				/>
				<p>
					Pricing follows the same idea. A free plan covers 500 items, a 30-day
					text archive and a small daily allowance of AI summaries. A paid plan
					adds a permanent archive, more collections, grounded questions and API
					access. Team workspaces are listed as planned, not available, until
					the individual product is stable.
				</p>
			</ProseSection>

			<ProseSection
				id="releases"
				num="06 / Shipping"
				title="Three releases in eight days"
			>
				<p>
					The public changelog shows how the first version came together. The
					foundation came first, then reading and verification, then the pieces
					that connect the archive to other tools.
				</p>
				<DataTable
					caption="Public changelog · newest last"
					head={["Version", "Date", "What shipped"]}
					rows={releaseRows}
					wide
				/>
				<p>
					The project is organised as a monorepo with the web app, the
					extension, the API, authentication, the database layer, shared UI and
					deployment as separate packages. In the third release, the extension
					popup moved onto the same shared design tokens as the web app instead
					of keeping its own styles.
				</p>
			</ProseSection>
		</SubpageShell>
	);
}
