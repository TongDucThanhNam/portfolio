import { createFileRoute } from "@tanstack/react-router";

import { SITE_URL } from "@/components/site/CaseStudyParts";
import { ProseSection, SubpageShell } from "@/components/site/SubpageShell";

const PAGE_URL = `${SITE_URL}/projects`;
const TITLE = "Case studies: how I design, build and measure software";
const DESCRIPTION =
	"Eight in-depth case studies by Tong Duc Thanh Nam: a browser game, a GPU video renderer, an Android TV launcher, an Android keyboard, a research browser extension, a knowledge inbox, a secure note app and a branching AI chat interface.";

export const Route = createFileRoute("/projects/")({
	head: () => ({
		meta: [
			{ title: TITLE },
			{ name: "description", content: DESCRIPTION },
			{ property: "og:type", content: "website" },
			{ property: "og:title", content: TITLE },
			{ property: "og:description", content: DESCRIPTION },
			{ property: "og:url", content: PAGE_URL },
		],
		links: [{ rel: "canonical", href: PAGE_URL }],
	}),
	component: CaseStudiesIndex,
});

const studies = [
	{
		href: "/projects/nova-ark",
		name: "Nova Ark",
		kind: "Browser game · React, Three.js",
		summary:
			"A free card-pack opening game with fixed, published odds, rewards that can never be lost or granted twice, and a 3D opening table that starts light and only raises quality after measuring the device.",
		fact: "9 → 4 draw calls for a sealed pack",
	},
	{
		href: "/projects/seek2mp4",
		name: "seek2mp4",
		kind: "Video tooling · Electron, Direct3D 11, NVENC",
		summary:
			"Renders any web page that exposes window.seek(t) into a byte-identical H.264 video, keeping every frame on the GPU and proving frame order with a one-pixel marker row.",
		fact: "4.5× faster than parallel screenshots with motion blur",
	},
	{
		href: "/projects/astrohome",
		name: "AstroHome",
		kind: "Android TV launcher · Kotlin, Compose",
		summary:
			"An ad-free home screen for Google TV that reads the standard channels apps already publish and resumes YouTube on the device without a Google login.",
		fact: "52–60 MB vs 124–167 MB for the stock launcher",
	},
	{
		href: "/projects/seller-keyboard",
		name: "Seller Keyboard",
		kind: "Android keyboard · Kotlin, Compose",
		summary:
			"A published keyboard that turns repeated customer replies into reviewed templates, built around a privacy contract for what a keyboard must never read, keep or send.",
		fact: "80% fewer taps across 40 scripted scenarios",
	},
	{
		href: "/projects/web-copilot",
		name: "Eragear Web Copilot",
		kind: "Browser extension · WXT, React",
		summary:
			"A research extension where a person checks every source before an AI reads it: Google results overlay, Markdown clipper and questions sent to AI tabs the user already has open.",
		fact: "No server, no account, no API keys",
	},
	{
		href: "/projects/link-saver",
		name: "Link Saver",
		kind: "Web app + extension · TanStack Start, Cloudflare",
		summary:
			"A knowledge inbox that saves pages as clean Markdown, keeps a dated, hashed copy of every version, and makes saved reading searchable by people, cited AI answers and MCP agents.",
		fact: "Every snapshot records URL, fetch time and hash",
	},
	{
		href: "/projects/mdx-vault",
		name: "mdx-vault",
		kind: "Desktop note app · Electron, MDX",
		summary:
			"A local-first note app where notes can contain interactive React islands, with five trust levels and a sandbox so AI-generated code is never trusted by default.",
		fact: "Files stay the source of truth",
	},
	{
		href: "/projects/ai-chatbot-tree",
		name: "AI Chatbot Tree",
		kind: "AI interface · Next.js, AI SDK",
		summary:
			"Stores a conversation as a tree but shows the chosen path as an ordinary chat, so you can branch, regenerate and compose context without giving up skimming.",
		fact: "Works with the AI SDK unchanged",
	},
];

function CaseStudiesIndex() {
	return (
		<SubpageShell
			kicker="Case studies"
			title={
				<>
					How the work was made<span className="text-rebar">.</span>
				</>
			}
			lede={
				<>
					Each case study explains one project from the inside: the problem it
					solves, the decisions that shaped it, the trade-offs I accepted and
					the numbers I measured. They are written from the source code, design
					notes and benchmark logs in each project&apos;s public repository, or
					from the live product and its public changelog when the code is
					private.
				</>
			}
		>
			<section
				aria-label="All case studies"
				className="border-t border-ink/30 px-pad-x"
			>
				<ul>
					{studies.map((study, index) => (
						<li key={study.href} className="border-b border-ink/20">
							<a
								href={study.href}
								className="group grid gap-3 py-8 transition-colors hover:text-rebar md:grid-cols-[44px_minmax(0,0.9fr)_minmax(0,1.3fr)] md:gap-8"
							>
								<span className="font-mono text-[0.6rem] text-rebar">
									{String(index + 1).padStart(2, "0")}
								</span>
								<span>
									<span className="block font-['Archivo_Variable'] text-[clamp(1.5rem,2.6vw,2.4rem)] font-medium leading-tight tracking-[-0.04em]">
										{study.name}
									</span>
									<span className="mt-2 block font-mono text-[0.6rem] uppercase tracking-[0.08em] text-ink-soft">
										{study.kind}
									</span>
								</span>
								<span className="text-ink-soft">
									<span className="block max-w-[62ch] text-[0.95rem] leading-7">
										{study.summary}
									</span>
									<span className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.62rem] uppercase tracking-[0.08em]">
										<span className="text-ink">{study.fact}</span>
										<span className="border-b border-rebar text-ink group-hover:text-rebar">
											Read the case study →
										</span>
									</span>
								</span>
							</a>
						</li>
					))}
				</ul>
			</section>

			<ProseSection
				id="method"
				num="About these pages"
				title="How the case studies are written"
			>
				<p>
					Every figure on these pages comes from a measurement recorded in the
					project itself: a benchmark script, a device test or a log kept next
					to the code. When a result only holds under certain conditions, such
					as one GPU, one emulator or one television, the case study says so.
				</p>
				<p>
					Some of my work, such as client tools and internal automation, lives
					in private repositories and is only summarised on the{" "}
					<a href="/#projects">home page</a>. If you would like to know more
					about any project, the <a href="/#contact">contact section</a> is the
					quickest way to reach me.
				</p>
			</ProseSection>
		</SubpageShell>
	);
}
