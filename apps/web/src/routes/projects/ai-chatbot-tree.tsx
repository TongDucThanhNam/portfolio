import { createFileRoute } from "@tanstack/react-router";

import {
	caseStudyHead,
	DataTable,
	MetaLinks,
} from "@/components/site/CaseStudyParts";
import { ProseSection, SubpageShell } from "@/components/site/SubpageShell";

const REPO = "https://github.com/TongDucThanhNam/ai-chatbot-tree";
const DEMO = "https://ai-chatbot-tree.vercel.app";

export const Route = createFileRoute("/projects/ai-chatbot-tree")({
	head: () =>
		caseStudyHead({
			slug: "ai-chatbot-tree",
			title: "AI Chatbot Tree: branching conversations with a linear chat view",
			description:
				"Case study: AI Chatbot Tree stores a conversation as a tree but shows it as a normal chat, by projecting a chosen path into the message list the AI SDK expects. Branch, regenerate and compose context without losing skimmability.",
		}),
	component: AiChatbotTreeCaseStudy,
});

const viewRows = [
	["Linear chat", "Fast to read and skim", "Hard to branch, reorder or prune"],
	[
		"Canvas of nodes",
		"Free-form structure",
		"Slow to read: pan, zoom, node by node",
	],
	[
		"Tree data, linear view",
		"Branch freely, read as a chat",
		"Needs a projection step",
	],
];

function AiChatbotTreeCaseStudy() {
	return (
		<SubpageShell
			kicker="Case study · AI interface · 2026"
			title={
				<>
					AI Chatbot Tree<span className="text-rebar">.</span> Tree data, linear
					view.
				</>
			}
			lede={
				<>
					Chat is a good way to read an AI conversation and a poor way to manage
					one. As soon as you want to try two directions, drop a dead end or
					reuse an earlier answer, a single scrolling thread gets in the way. AI
					Chatbot Tree keeps every message in a tree, then shows whichever path
					you choose as an ordinary chat.
				</>
			}
			meta={[
				{ label: "Role", value: "Solo: concept, engineering, write-up" },
				{
					label: "Stack",
					value: "Next.js 16, AI SDK 6, Zustand, D3, React Flow",
				},
				{ label: "License", value: "MIT" },
				{
					label: "Links",
					value: (
						<MetaLinks
							links={[
								{ href: DEMO, label: "Live demo" },
								{ href: REPO, label: "Source" },
							]}
						/>
					),
				},
			]}
		>
			<ProseSection
				id="problem"
				num="01 / The problem"
				title="Linear chat is easy to read and hard to steer"
			>
				<p>
					A conversation with a language model is linear because the model is
					linear: it predicts the next token from everything before it. Chat
					interfaces copied that shape. The result is that the most useful moves
					in a long conversation, such as branching, comparing two answers or
					removing a wrong turn from the context, are awkward or impossible.
				</p>
				<p>
					Canvas-style tools solve the structure problem by putting every
					message on a board of connected nodes. They are great for organising,
					but they give up something people are very good at: skimming a
					vertical column of text. Reading an answer spread across nodes means
					panning and zooming instead of scrolling.
				</p>
				<DataTable
					caption="Three ways to show a conversation"
					head={["View", "Good at", "Costs"]}
					rows={viewRows}
				/>
			</ProseSection>

			<ProseSection
				id="idea"
				num="02 / The idea"
				title="The tree is the truth, the chat is a slice"
			>
				<p>
					Every message is a node in one conversation tree, and that tree is the
					single source of truth. What the chat panel shows is a projection: a
					chosen root and an ordered sequence of nodes, which I call the
					projection recipe. The app turns that recipe into the plain list of
					messages the chat library expects, and the same list is what the model
					receives as context.
				</p>
				<p>
					The recipe does not have to follow parent links. You can start from
					any node, append nodes from other branches, reorder steps or remove
					them. That makes context an explicit thing you edit, rather than a
					side effect of where you happen to be in a thread.
				</p>
			</ProseSection>

			<ProseSection
				id="sdk"
				num="03 / Working with the SDK"
				title="No changes to the chat library"
			>
				<p>
					The Vercel AI SDK&apos;s chat hook expects a flat array of messages
					and manages streaming itself. Rewriting that library would have made
					every upgrade painful. Instead, a custom hook sits between the tree
					and the SDK:
				</p>
				<ol>
					<li>
						Before sending, it projects the recipe into the message array and
						creates placeholder nodes in the tree for the new user message and
						the coming answer.
					</li>
					<li>
						While the answer streams, the tree is locked so the projection
						cannot change underneath it.
					</li>
					<li>
						When the stream finishes, the final user and assistant messages are
						committed back into the tree and the lock is released.
					</li>
				</ol>
				<p>
					The hook also exposes the operations that make a tree worth having:
					send a message as a new isolated root, regenerate an answer as a
					sibling branch, and add a hand-written message anywhere. A branch
					selector inside the chat switches between siblings without leaving the
					linear view.
				</p>
			</ProseSection>

			<ProseSection
				id="seeing"
				num="04 / Seeing the tree"
				title="Two maps for when you need them"
			>
				<p>
					The chat stays the main view, and two optional views show the
					structure. A compact tree navigator built with D3 sits beside the
					chat: hover a node to read it, click to jump. A full canvas built with
					React Flow lets you set the projection root with a right-click and
					drag connections to add nodes to the recipe. Steps in the recipe that
					are not parent and child are drawn as virtual edges, so you can see
					where context was composed by hand.
				</p>
				<p>
					A context panel previews exactly what will be sent and shows simple
					statistics, and the whole tree can be exported, imported or reset.
				</p>
			</ProseSection>

			<ProseSection
				id="engineering"
				num="05 / Details"
				title="Small choices that keep it fast and safe"
			>
				<ul>
					<li>
						<strong>Path cache.</strong> Walking from a node to the root happens
						constantly, so ancestor paths are cached instead of recomputed.
					</li>
					<li>
						<strong>Compressed persistence.</strong> The tree is saved locally
						with lz-string compression, a version number for migrations and a
						checksum that flags a save changed outside the app. Interface-only
						state such as zoom level is not saved.
					</li>
					<li>
						<strong>Thin server.</strong> The only API route converts the
						projected messages to model messages and streams the response.
					</li>
				</ul>
			</ProseSection>

			<ProseSection id="next" num="06 / Next" title="What is not done yet">
				<ul>
					<li>Showing a partial answer as a draft node while it streams.</li>
					<li>Database persistence instead of browser storage only.</li>
					<li>Richer rendering for images and other media in the chat.</li>
				</ul>
				<p>
					The project started from a short essay I wrote about why chat
					interfaces feel limiting. Building it turned the argument into
					something people can try: the structure of a canvas, with the reading
					experience of a chat.
				</p>
			</ProseSection>
		</SubpageShell>
	);
}
