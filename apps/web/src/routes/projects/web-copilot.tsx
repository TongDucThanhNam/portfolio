import { createFileRoute } from "@tanstack/react-router";

import {
	caseStudyHead,
	Lead,
	MetaLinks,
} from "@/components/site/CaseStudyParts";
import {
	Figure,
	ProseSection,
	SubpageShell,
} from "@/components/site/SubpageShell";

const REPO = "https://github.com/TongDucThanhNam/eragear-web-extension";
const IMG = "/images/projects/web-copilot";

export const Route = createFileRoute("/projects/web-copilot")({
	head: () =>
		caseStudyHead({
			slug: "web-copilot",
			title:
				"Eragear Web Copilot: a research browser extension that keeps people in the loop",
			description:
				"Case study: Eragear Web Copilot, a Chrome and Firefox extension that clips pages to clean Markdown, helps filter Google results for an AI workspace, and asks AI tabs the user already has open, without API keys or a server.",
		}),
	component: WebCopilotCaseStudy,
});

function WebCopilotCaseStudy() {
	return (
		<SubpageShell
			kicker="Case study · Browser extension · 2025–2026"
			title={
				<>
					Web Copilot<span className="text-rebar">.</span> The human picks, the
					AI reads.
				</>
			}
			lede={
				<>
					Eragear Web Copilot is a browser extension for Chrome and Firefox that
					sits between the web and an AI workspace. It turns pages into clean
					Markdown, helps filter search results before an AI reads them, and can
					ask a question in the AI chat tabs a person already has open. It runs
					entirely in the browser: no server of its own, no account and no API
					keys.
				</>
			}
			meta={[
				{ label: "Role", value: "Solo: product, extension, UI design" },
				{
					label: "Stack",
					value: "WXT, React, TypeScript, Tailwind CSS, Vitest",
				},
				{ label: "Browsers", value: "Chrome (MV3), Firefox (MV2)" },
				{
					label: "Links",
					value: (
						<MetaLinks
							links={[{ href: REPO, label: "Source on GitHub" }]}
							note="Published on Chrome and Firefox stores"
						/>
					),
				},
			]}
		>
			<Lead>
				<Figure
					src={`${IMG}/google-overlay.webp`}
					alt="A Google results page with a yellow sticky-note overlay from Web Copilot offering to save the search results to Eragear."
					width={1280}
					height={800}
					caption="The search overlay. When a search was opened from the workspace, a sticky note offers to send the results back."
				/>
			</Lead>

			<ProseSection
				id="problem"
				num="01 / The problem"
				title="AI research tools read too much, too early"
			>
				<p>
					Most AI research features follow one pattern: send a question, let a
					model search the web, let it pick sources and summarise them. It is
					fast, but the person loses the part of research that matters most,
					deciding which sources are worth trusting. A confident summary built
					on a weak source is worse than no summary.
				</p>
				<p>
					Web Copilot reverses the order. The AI can suggest what to search for,
					but a person looks at the results, chooses what to send and opens the
					pages. The AI only reads what the person has already checked.
				</p>
			</ProseSection>

			<ProseSection
				id="workflow"
				num="02 / Workflow"
				title="A research loop with a human at every gate"
			>
				<ol>
					<li>
						The user asks a question in the Eragear workspace, and the assistant
						proposes a search query.
					</li>
					<li>
						A Google Search tab opens. Because the extension knows this search
						came from the workspace, it shows a small overlay on the results
						page.
					</li>
					<li>
						The user reviews the results and sends the ones worth reading back
						to the workspace as titles, links and snippets.
					</li>
					<li>
						The assistant suggests which page to read. The user opens it, and
						the extension clips the page into Markdown with its title, author,
						dates and tags.
					</li>
					<li>The clipped page becomes context for the chat.</li>
				</ol>
				<p>
					Every step waits for a deliberate action from the user. The assistant
					can suggest a search, but it only reads pages and results that the
					person has chosen to send.
				</p>
				<Figure
					src={`${IMG}/clipper-popup.webp`}
					alt="The Web Copilot popup showing a clipped documentation page: a properties table with title, source, author, dates and tags, followed by the page converted to Markdown, with Copy and Send buttons."
					width={1280}
					height={800}
					caption="The clipper. Page metadata becomes a properties table and the article becomes Markdown, ready to copy or send."
				/>
			</ProseSection>

			<ProseSection
				id="byom"
				num="03 / Bring your own model"
				title="Using the AI tabs you already pay for"
			>
				<p>
					Many people already have a ChatGPT, Claude, Gemini, Grok or DeepSeek
					tab open, often on a paid plan. Asking them to create API keys and pay
					twice for a side tool makes little sense. Quick AI uses those sessions
					instead.
				</p>
				<p>
					The popup sends a request to the extension&apos;s background script,
					which finds an open tab for the chosen provider or opens one. A
					content script in that tab types the prompt into the page, submits it,
					waits for the answer and streams the text back to the popup as it
					appears. The prompt and the answer stay inside the user&apos;s own
					browser.
				</p>
				<p>
					Every provider is wrapped in an adapter with the same small interface:
					whether the page is ready, how to submit a prompt, whether a response
					is still generating, and how to read the latest answer. Chat sites
					change their markup often, so isolating each one behind an adapter
					keeps a breaking change in one provider from affecting the others.
					Per-provider settings control auto-submit and delays, and conversation
					sync is off unless the user turns it on.
				</p>
			</ProseSection>

			<ProseSection
				id="safety"
				num="04 / Messaging safety"
				title="Treat every message as untrusted"
			>
				<p>
					An extension talks to several parties: its popup, its background
					script, content scripts on Google and on chat sites, and the workspace
					page. Each message type is defined once in a shared protocol module,
					and every incoming message is checked by a type guard before it is
					used. A search request must carry a non-empty query; a clipped page
					must have a title, a URL and content, or it is dropped.
				</p>
				<p>
					The bridge to the workspace only listens on the workspace&apos;s own
					domain, and it ignores window messages unless they come from the same
					window and the same origin. Those guards and the Google results parser
					have unit tests, since a silent parsing failure would send the wrong
					sources to the AI.
				</p>
			</ProseSection>

			<ProseSection
				id="design"
				num="05 / Design"
				title="A study notebook, not a dashboard"
			>
				<p>
					Research tools tend to look like control panels. I designed the
					interface around a &quot;studygram&quot; notebook style instead: paper
					textures, sticky notes, washi tape and handwritten headings. The aim
					was practical as much as visual. A clipped page that looks like a page
					in your own notebook invites you to read and annotate it, rather than
					forward it straight to a model.
				</p>
				<p>
					An onboarding modal and a quick-start panel introduce the flow on
					first use, because the workflow only works if people understand why
					the extension waits for them.
				</p>
			</ProseSection>

			<ProseSection
				id="lessons"
				num="06 / Lessons"
				title="What building on other people's pages taught me"
			>
				<ul>
					<li>
						Automating a third-party web page is fragile by nature. Adapters,
						readiness checks and clear error messages matter more than clever
						selectors.
					</li>
					<li>
						Browsers differ more than their shared APIs suggest. The Chrome
						build uses Manifest V3, while the Firefox build stays on Manifest
						V2, which proved more stable for page extraction.
					</li>
					<li>
						&quot;Human in the loop&quot; has to be designed into each step. If
						the confirm button is easy to skip, the loop disappears.
					</li>
				</ul>
			</ProseSection>
		</SubpageShell>
	);
}
