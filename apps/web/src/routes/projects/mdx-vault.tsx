import { createFileRoute } from "@tanstack/react-router";

import {
	caseStudyHead,
	DataTable,
	MetaLinks,
} from "@/components/site/CaseStudyParts";
import { ProseSection, SubpageShell } from "@/components/site/SubpageShell";

const REPO = "https://github.com/TongDucThanhNam/mdx-vault";

export const Route = createFileRoute("/projects/mdx-vault")({
	head: () =>
		caseStudyHead({
			slug: "mdx-vault",
			title: "mdx-vault: a local-first note app where notes can be interactive",
			description:
				"Case study: mdx-vault, a desktop note app that keeps plain files as the source of truth, adds interactive React islands through MDX, and treats AI-generated code as untrusted with five trust levels and a sandbox.",
		}),
	component: MdxVaultCaseStudy,
});

const trustLevels = [
	["0", "Plain Markdown and static MDX", "Rendered directly"],
	[
		"1",
		"Safe HTML and SVG",
		"Sanitised: no scripts, event handlers or javascript: links",
	],
	[
		"2",
		"Built-in components",
		"Rendered from the app's registry, props validated by schema",
	],
	[
		"3",
		"Vault components",
		"Explicit trust, separate compile, manifest, dependency allowlist",
	],
	[
		"4",
		"Arbitrary HTML, CSS and JS",
		"Always in a sandboxed iframe with no default permissions",
	],
];

function MdxVaultCaseStudy() {
	return (
		<SubpageShell
			kicker="Case study · Desktop app · 2026 · In development"
			title={
				<>
					mdx-vault<span className="text-rebar">.</span> Notes you can interact
					with, files you still own.
				</>
			}
			lede={
				<>
					mdx-vault is a desktop note app in the spirit of Obsidian: a folder of
					plain files, wikilinks, backlinks, search and a graph. The difference
					is the format. Notes are MDX, so a page about probability can include
					a slider you drag instead of a paragraph you reread. Because MDX turns
					a document into code, the project is as much about security as it is
					about notes.
				</>
			}
			meta={[
				{ label: "Role", value: "Solo: product, architecture, security" },
				{
					label: "Stack",
					value: "Electron, React, CodeMirror 6, MDX, SQLite FTS5, Bun",
				},
				{ label: "Status", value: "In active development" },
				{
					label: "Links",
					value: (
						<MetaLinks links={[{ href: REPO, label: "Source on GitHub" }]} />
					),
				},
			]}
		>
			<ProseSection
				id="thesis"
				num="01 / Thesis"
				title="When text is cheap, understanding is the scarce part"
			>
				<p>
					AI has made producing text almost free. What is still scarce is
					understanding: building a mental model, checking it and remembering
					it. Some ideas are much easier to understand by manipulating them, the
					way explorable explanations let you change a variable and watch the
					result.
				</p>
				<p>
					So the idea is a note app where a note can contain small interactive
					pieces. But it is still a note app, not an &quot;AI notebook&quot;.
					People write the notes. The anti-goal is written down explicitly: no
					flow where you type a topic and the AI writes the whole note and all
					of its components.
				</p>
			</ProseSection>

			<ProseSection
				id="invariants"
				num="02 / What stays the same"
				title="The parts of Obsidian worth keeping"
			>
				<ul>
					<li>
						A vault is a normal folder, and a note is a plain-text file that any
						editor can open and any version control system can track.
					</li>
					<li>
						Files are the source of truth. The SQLite index with full-text
						search is only a cache that can be deleted and rebuilt.
					</li>
					<li>
						Wikilinks, backlinks, tags, a graph view, a command palette and a
						fast editor are part of the baseline, not extras.
					</li>
				</ul>
				<p>
					The mental model for a note borrows from web rendering: a static
					document shell with interactive islands, similar to partial
					prerendering. Most of a note is ordinary prose. An island is a
					component such as a quiz, an equation slider or a chart, and every
					island should have a static fallback for export.
				</p>
			</ProseSection>

			<ProseSection
				id="security"
				num="03 / Security model"
				title="A document that can run code needs seatbelts"
			>
				<p>
					MDX compiles to JavaScript, and rendering it means running that
					JavaScript. A note might contain code written by the user, by another
					person or by an AI. Most people cannot read code to judge whether it
					is safe, so the app has to be safe by default. The project&apos;s
					security document is treated as a fixed rule: if a feature conflicts
					with it, the feature is wrong.
				</p>
				<DataTable
					caption="Five trust levels for note content"
					head={["Level", "Content", "How it runs"]}
					rows={trustLevels}
					wide
				/>
				<p>Underneath the trust levels are a few concrete rules:</p>
				<ul>
					<li>
						The Electron window runs with context isolation and the renderer
						sandbox on, and Node.js integration off. Links to the web open in
						the system browser.
					</li>
					<li>
						Every file path from the interface goes through one function that
						rejects anything escaping the vault folder. The interface only ever
						sees relative paths.
					</li>
					<li>
						Files are written to a temporary file and then renamed, so a crash
						never leaves a half-written note.
					</li>
					<li>
						Sandboxed islands run in an iframe that may run scripts but is not
						same-origin with the app. Messages in both directions are validated
						against a schema, and network, file and storage access are off
						unless a manifest grants them.
					</li>
				</ul>
			</ProseSection>

			<ProseSection
				id="ai"
				num="04 / AI, on request"
				title="The assistant proposes a diff. You approve it."
			>
				<p>
					AI in mdx-vault is a tool you call on a selection: make this
					interactive, generate a figure, turn this code block into a
					playground, fix this component. It never edits a file directly. It
					returns a patch, and nothing is written until the user approves it.
				</p>
				<p>
					Generated components go through compile, lint, test and preview steps,
					with a repair loop when one fails. Where possible the AI picks a
					template component and fills in its properties rather than writing new
					code each time, because a reviewed template is easier to trust than
					fresh code.
				</p>
				<p>
					The roadmap orders this on purpose: the sandbox was built before the
					AI assistant. Otherwise generated code would have had nowhere safe to
					run, and the first version would have broken the security model.
				</p>
			</ProseSection>

			<ProseSection
				id="architecture"
				num="05 / Architecture"
				title="Thin privileged process, typed bridges"
			>
				<p>
					The Electron main process owns the file system, the file watcher and
					the SQLite index. Every IPC handler validates its input with a schema.
					A preload script exposes a few narrow, typed APIs to the interface for
					the vault, the index, the graph and app settings.
				</p>
				<p>
					The interface uses CodeMirror 6 for editing, compiles MDX in a worker,
					loads the graph library only when the graph is opened, and has typed
					English and Vietnamese translations. Startup is tuned so the window
					picks the saved light or dark theme before its first paint, and
					expensive modules load only when first used.
				</p>
				<p>
					Development and CI run on Bun 1.4, while the app itself runs in
					Electron. A check script enforces that boundary so no Bun-only API
					slips into code that ships. The repository has over a hundred test
					files covering settings, routing, commands, bookmarks and more.
				</p>
			</ProseSection>

			<ProseSection
				id="scope"
				num="06 / Scope"
				title="Limits written down on purpose"
			>
				<p>
					Each milestone lists what it deliberately does not do. The editor is
					single-pane: split views, a plugin runtime and a general language
					server are out of scope until the single-pane workbench is proven
					stable. The graph shows notes only, without tag or attachment nodes.
				</p>
				<p>
					Writing those limits next to the features has been the most useful
					habit in the project. It keeps a large idea shippable, and it makes it
					clear which gaps are decisions rather than bugs.
				</p>
			</ProseSection>
		</SubpageShell>
	);
}
