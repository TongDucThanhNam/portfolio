import { createFileRoute } from "@tanstack/react-router";

import {
	caseStudyHead,
	DataTable,
	MetaLinks,
} from "@/components/site/CaseStudyParts";
import { ProseSection, SubpageShell } from "@/components/site/SubpageShell";

const REPO = "https://github.com/TongDucThanhNam/seek2mp4";

export const Route = createFileRoute("/projects/seek2mp4")({
	head: () =>
		caseStudyHead({
			slug: "seek2mp4",
			title:
				"seek2mp4: rendering any web page to a deterministic MP4 on the GPU",
			description:
				"Case study: how seek2mp4 turns an HTML page with a window.seek(t) function into a byte-identical H.264 video, keeping frames on the GPU with Direct3D 11 and NVENC, and how it compares with screenshot-based rendering.",
		}),
	component: Seek2Mp4CaseStudy,
});

const referenceRuns = [
	["1080×1920 @ 60 fps", "1", "3", "2.57 s", "2.33×"],
	["1080×1920 @ 60 fps", "8", "3", "9.04 s", "0.66×"],
	["1080×1920 @ 60 fps", "8", "1", "22.97 s", "0.26×"],
	["1920×1080 @ 30 fps", "1", "3", "1.92 s", "3.12×"],
	["1920×1080 @ 30 fps", "8", "3", "5.20 s", "1.15×"],
];

const playwrightRuns = [
	["seek2mp4", "3.18 s", "6.18 s"],
	[
		"Playwright, 6 browsers, JPEG q90",
		"4.42 s (1.4× slower)",
		"27.87 s (4.5× slower)",
	],
	["Playwright, 6 browsers, PNG", "13.89 s (4.4× slower)", "not run"],
];

function Seek2Mp4CaseStudy() {
	return (
		<SubpageShell
			kicker="Case study · Video tooling · 2026"
			title={
				<>
					seek2mp4<span className="text-rebar">.</span> Web pages in, exact
					video out.
				</>
			}
			lede={
				<>
					Motion graphics built with HTML, CSS and canvas are easy to write and
					hard to export. seek2mp4 asks a page for one thing, a function that
					draws the frame at time <code>t</code>, and renders it to an H.264 MP4
					that comes out byte for byte the same every time. Frames stay on the
					graphics card from paint to encoder.
				</>
			}
			meta={[
				{ label: "Role", value: "Solo: design, native code, benchmarks" },
				{
					label: "Stack",
					value: "TypeScript, Electron 45, Direct3D 11, HLSL, NVENC, ffmpeg",
				},
				{ label: "Platform", value: "Windows 10/11 with a hardware GPU" },
				{
					label: "Links",
					value: (
						<MetaLinks
							links={[{ href: REPO, label: "Source on GitHub" }]}
							note="Open source"
						/>
					),
				},
			]}
		>
			<ProseSection
				id="problem"
				num="01 / The problem"
				title="Screen recording is not rendering"
			>
				<p>
					If you animate a product reel in the browser, the obvious ways to get
					a video out are a screen recorder or a script that takes a screenshot
					of every frame. A recorder drops frames whenever the machine is busy,
					so two exports never match. Screenshots are exact but slow: each frame
					is painted, compressed into an image, copied to another process and
					decoded again before an encoder ever sees it. Motion blur multiplies
					that cost, because each output frame needs several samples.
				</p>
				<p>
					I wanted a renderer that treats the page like a film camera treats a
					scene: ask for the exact moment, capture it, move on, and produce the
					same file on every run so a change in the video always means a change
					in the page.
				</p>
			</ProseSection>

			<ProseSection
				id="contract"
				num="02 / The page contract"
				title="One function: window.seek(t)"
			>
				<p>
					A page opts in by defining <code>window.seek(t)</code>, where{" "}
					<code>t</code> is a time in seconds. The function may be synchronous
					or return a promise, and it has one hard rule: it must be a pure
					function of time. Calling it for second 2.5 must produce the same
					picture whether second 2.4 was drawn before it or not. That rule is
					what lets several workers render different parts of the video in
					parallel and still stitch together a seamless file.
				</p>
				<p>
					Pages that already use a timeline library do not need changes. When{" "}
					<code>window.seek</code> is missing, seek2mp4 adapts Remotion and
					Hyperframes timelines, CSS Web Animations, and pages with HTML5{" "}
					<code>&lt;video&gt;</code> elements, which it decodes with WebCodecs
					instead of letting the browser play them in real time. A page that
					offers none of these fails after a three-second grace period rather
					than producing a silent, frozen video.
				</p>
			</ProseSection>

			<ProseSection
				id="pipeline"
				num="03 / Pipeline"
				title="Keeping every frame on the GPU"
			>
				<p>
					Each worker owns an offscreen Electron window. Electron 45 can hand
					out the window's paint as a Direct3D 11 shared texture, and a small
					native addon opens that texture in the same process without copying
					it. From there, everything happens in HLSL compute shaders:
				</p>
				<ol>
					<li>
						<strong>Accumulate subframes.</strong> For motion blur, each
						subframe is converted to exact 8-bit integers and summed into a
						16-bit-per-channel texture. A bitmask checks that every subframe was
						added exactly once.
					</li>
					<li>
						<strong>Round and dither.</strong> The sum is divided with rounding,
						then a fixed dither pattern from a seeded hash is added so gradients
						do not band. The seed is a constant, so the noise is the same on
						every run.
					</li>
					<li>
						<strong>Convert colour.</strong> Pixels are converted to BT.709
						TV-range YUV and written straight into the NV12 layout the hardware
						encoder expects.
					</li>
					<li>
						<strong>Encode in VRAM.</strong> NVIDIA&apos;s NVENC encodes each
						fixed-length segment, and a single ffmpeg pass joins the segments
						into the final MP4.
					</li>
				</ol>
				<p>
					Machines without NVENC, or users who prefer the software encoder, fall
					back to a WebGL2 accumulator and libx264. The WebGL2 path uses the
					same integer and rounding math, and a test checks that both backends
					agree bit for bit.
				</p>
			</ProseSection>

			<ProseSection
				id="determinism"
				num="04 / Determinism"
				title="Proving which frame you are looking at"
			>
				<p>
					Offscreen paint events are not a reliable clock. Under load, Chromium
					can deliver them late, deliver the same frame twice or skip one. If
					the renderer trusted arrival order, a busy machine would quietly blend
					the wrong subframes together.
				</p>
				<p>
					seek2mp4 makes the window one pixel taller than the video and draws a
					tiny 8×1 marker in that extra row. The marker&apos;s colours encode a
					4-bit epoch and a 20-bit sequence number. A captured frame is accepted
					only when all eight marker pixels agree exactly. Older frames are
					ignored; if a frame arrives from the future, the partial frame is
					thrown away, the epoch advances and the page is asked to draw the
					current frame again. These rewinds are counted in the per-segment
					statistics, so a slow page shows up in the numbers instead of in the
					video.
				</p>
				<p>
					Segments always start at fixed frame numbers counted from zero, no
					matter how many workers run. Combined with pinned Chromium raster
					flags, a fixed dither seed and fixed encoder threading, the output is
					byte-identical across runs and across worker counts on the same
					machine, GPU driver and ffmpeg build.
				</p>
				<h3>The bug that only happened one time in twenty</h3>
				<p>
					While checking hashes on the showcase page, roughly one render in
					twenty came out different. The cause was not in the renderer. For the
					same stylesheet URL, Google Fonts occasionally served a slightly
					different file for one font, which moved a few glyphs by 1/64 of a
					pixel. A persistent browser cache now keeps the same font files
					between renders on one machine, and the documentation tells users to
					ship fonts next to the page when they need identical output
					everywhere.
				</p>
			</ProseSection>

			<ProseSection
				id="speed"
				num="05 / Speed"
				title="What the numbers look like"
			>
				<p>
					The built-in benchmark renders a 15-second, 1080p, 60 fps showcase
					page with an embedded H.264 video, timeline animations and web fonts:
					900 frames. On a laptop RTX 3060 with two workers it finishes in about
					3.0 to 3.1 seconds, roughly 4.9 times faster than real time, with zero
					rewinds and the same SHA-256 hash for one, two, three or four workers.
				</p>
				<DataTable
					caption="Reference runs · RTX 5060, Core i5-12400F · 6 s of video per row"
					head={["Output", "Subframes", "Workers", "Wall time", "Speed"]}
					rows={referenceRuns}
					wide
				/>
				<p>
					Motion blur is where the design pays off. The usual alternative drives
					headless Chromium with Playwright, takes a screenshot per frame and
					pipes it into ffmpeg. For a fair comparison, I gave that pipeline six
					parallel browsers and let seek2mp4 use six workers, on six seconds of
					1080×1920 video at 60 fps.
				</p>
				<DataTable
					caption="Same machine · 360 frames · lower is better"
					head={["Pipeline", "No motion blur", "8 subframes"]}
					rows={playwrightRuns}
					wide
				/>
				<p>
					Without blur, parallel JPEG screenshots come close. With eight
					subframes per frame the gap grows to 4.5 times, because every
					screenshot still goes through image compression and decompression. The
					outputs were compared frame by frame: 47 dB PSNR without blur, where
					the remaining difference is colour conversion.
				</p>
			</ProseSection>

			<ProseSection
				id="tradeoffs"
				num="06 / Trade-offs"
				title="Two faster modes, each with a cost"
			>
				<p>
					<strong>Atlas mode</strong> loads up to eight copies of the page into
					one window, laid out as a grid, and shows a different subframe in each
					copy. One paint then carries eight subframes. On a short DOM animation
					it cut a 2.4 to 2.9 second render to 1.4 to 1.6 seconds. The cost:
					gradients can land one level apart because raster tiles start at
					different offsets (about 54 dB PSNR against normal mode), and pages
					that decode video get slower, since every copy decodes its own stream.
				</p>
				<p>
					<strong>Optical-flow blur</strong> uses the dedicated optical flow
					hardware on recent NVIDIA cards to synthesise directional blur from
					one capture per frame. It works with remote URLs and video pages where
					atlas mode cannot, and it still resets cleanly at segment boundaries,
					so output stays identical across worker counts.
				</p>
				<p>
					Both are opt-in. The default path is the one with the simplest
					guarantees, and the faster modes document exactly what they give up.
				</p>
			</ProseSection>

			<ProseSection
				id="limits"
				num="07 / Limits"
				title="What it does not do yet"
			>
				<ul>
					<li>
						Only Windows with a Direct3D 11 hardware GPU has been verified.
						There is no CPU capture fallback, so most CI runners cannot render.
					</li>
					<li>
						The output is video only. Audio has to be muxed afterwards with
						ffmpeg.
					</li>
					<li>
						Because of the marker row, CSS <code>100vh</code> is one pixel
						taller than the video, so root layouts should size with{" "}
						<code>100%</code> instead.
					</li>
					<li>
						The shared-texture API is marked experimental in Electron, so the
						version is pinned to 45.0.0 exactly.
					</li>
				</ul>
				<p>
					The main lesson from this project: when a result has to be exact, make
					the proof part of the data. The marker row costs one pixel and removed
					a whole class of timing bugs.
				</p>
			</ProseSection>
		</SubpageShell>
	);
}
