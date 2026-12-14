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

const REPO = "https://github.com/TongDucThanhNam/AstroHome";
const RELEASES = "https://github.com/TongDucThanhNam/AstroHome/releases";

export const Route = createFileRoute("/projects/astrohome")({
	head: () =>
		caseStudyHead({
			slug: "astrohome",
			title: "AstroHome: an ad-free Android TV launcher for 2 GB televisions",
			description:
				"Case study: building AstroHome, an open-source home screen for Google TV and Android TV that uses about 54 MB of RAM, reads standard TV channels, and resumes YouTube without a Google login.",
		}),
	component: AstroHomeCaseStudy,
});

const memoryRows = [
	["Memory (total PSS)", "~124–167 MB", "52–60 MB"],
	["Scrolling frame rate (median)", "—", "~59.5 fps (16.8 ms)"],
	["Measure + layout per frame", "—", "0.06 ms"],
	["GPU frame time (p50)", "—", "6 ms"],
	["Frames drawn while idle (3 s)", "—", "0"],
	["APK size", "—", "1.5 MB"],
];

const imageRows = [
	["Memory cache", "15% of the app's memory class (~29 MB)"],
	["Disk cache", "64 MB, survives restarts"],
	["Header art", "Decoded at most 1280×720 (3.7 MB instead of 8.3 MB)"],
	["Blurred backdrops", "Decoded tiny, blurred once on a 24 px bitmap"],
];

function AstroHomeCaseStudy() {
	return (
		<SubpageShell
			kicker="Case study · Android TV · 2026"
			title={
				<>
					AstroHome<span className="text-rebar">.</span> A home screen that
					stays out of the way.
				</>
			}
			lede={
				<>
					The stock Google TV home screen is mostly a storefront: promoted rows,
					rentals and partner content, running on televisions with about 2 GB of
					memory. AstroHome is an open-source replacement that keeps the clean,
					content-first layout and drops the rest. It uses roughly a third of
					the stock launcher&apos;s memory and scrolls at about 60 frames per
					second on a budget TV.
				</>
			}
			meta={[
				{ label: "Role", value: "Solo: product, Android, measurement" },
				{
					label: "Stack",
					value: "Kotlin, Jetpack Compose for TV, Coil, TvProvider",
				},
				{ label: "Runs on", value: "Android TV 8.0+ (API 26)" },
				{
					label: "Links",
					value: (
						<MetaLinks
							links={[
								{ href: REPO, label: "Source" },
								{ href: RELEASES, label: "Releases" },
							]}
							note="Apache 2.0 · beta, Vietnamese UI"
						/>
					),
				},
			]}
		>
			<Lead>
				<Figure
					src="/images/projects/astrohome/astrohome-poster.webp"
					alt="AstroHome on a television: a hero banner, a row of app icons and a Continue Watching row, with badges reading 54 MB RAM, 60 FPS and Open Source."
					width={1600}
					height={900}
					caption="Project poster. The home screen keeps the familiar Google TV structure: a hero banner, apps, then content rows."
					dark
				/>
			</Lead>

			<ProseSection
				id="why"
				num="01 / Why"
				title="The TV was slow because of the home screen"
			>
				<p>
					On the Xiaomi Google TV I develop on, the launcher and its helper
					service used between 124 and 167 MB of memory, on a device with about
					1.8 GB available to apps. Opening a streaming app after the home
					screen often meant waiting for the system to reclaim memory first.
					Most of what the launcher was holding in memory was content I had not
					asked for.
				</p>
				<p>
					The goal was narrow: keep the parts of the home screen that help you
					get back to what you were watching, remove everything that sells, and
					measure the result on the cheapest hardware it has to run on.
				</p>
			</ProseSection>

			<ProseSection
				id="data"
				num="02 / Where content comes from"
				title="Use the standard Google TV skips"
			>
				<p>
					Android TV has a public contract for apps to publish their content to
					the home screen: preview channels and a &quot;Watch Next&quot; list,
					stored in the system TvProvider. Google TV&apos;s own launcher ignores
					most of it and only shows continue-watching rows for apps enrolled in
					an invite-only partner program.
				</p>
				<p>
					I considered a private plugin protocol that apps could implement for
					AstroHome, and rejected it. Reading the standard data means every
					well-behaved TV app works on day one with no changes, and there is no
					custom IPC surface to secure. On the development TV, a normal app
					holding the <code>READ_TV_LISTINGS</code> permission could read 4
					preview channels, 27 programs and a Watch Next entry published by
					installed apps.
				</p>
				<p>
					The decision has a cost, and the project records it plainly: apps that
					only publish through Google&apos;s partner program, which keeps its
					data inside Play services, do not appear.
				</p>
			</ProseSection>

			<ProseSection
				id="youtube"
				num="03 / A hard case"
				title="Continue watching YouTube without a Google login"
			>
				<p>
					YouTube was the gap that mattered most. The YouTube TV app publishes
					three preview channels but writes nothing to Watch Next, and the
					public YouTube API no longer exposes watch history. The remaining
					options needed browser cookies or account credentials, which would put
					someone&apos;s Google and Premium account at risk.
				</p>
				<p>The approach that shipped stays on the device:</p>
				<ul>
					<li>
						A notification listener watches only the YouTube TV app&apos;s media
						session, with no polling while idle. It records the title, channel,
						duration and position of videos that were partly watched: longer
						than 65 seconds, past the first few seconds and not yet near the
						end.
					</li>
					<li>
						Entries go into a small local file and are mapped into the same
						Continue Watching row as every other app, with a progress bar.
					</li>
					<li>
						Selecting one opens the official YouTube TV app at the exact second,
						so Premium and the user&apos;s own account keep working.
					</li>
					<li>
						Shortcuts to YouTube history and subscriptions cover videos started
						on a phone or computer.
					</li>
				</ul>
				<p>
					It is documented as a narrow, written-down exception to the rule of
					only reading standard data, with the reasons and limits next to it.
				</p>
			</ProseSection>

			<ProseSection
				id="performance"
				num="04 / Performance"
				title="Measured on the TV it has to run on"
			>
				<p>
					All numbers come from a release build with ahead-of-time compilation
					on a Xiaomi Google TV running Android 14 with 1.8 GB of usable memory.
				</p>
				<DataTable
					caption="Stock Google TV launcher vs AstroHome · same device"
					head={["Metric", "Stock launcher", "AstroHome"]}
					rows={memoryRows}
				/>
				<p>
					Images are the largest memory cost on a home screen, so they got
					explicit budgets instead of library defaults. Cards decode at their
					on-screen size and use a 16-bit colour format, and blurred backgrounds
					are blurred once on a tiny bitmap and scaled up, which is far cheaper
					than a live blur effect on a television GPU.
				</p>
				<DataTable
					caption="Image budgets"
					head={["Item", "Budget"]}
					rows={imageRows}
				/>
				<p>
					Row transitions run on the GPU only, which keeps layout work at about
					0.06 ms per frame while scrolling, and the screen draws nothing at all
					when the user is not interacting with it.
				</p>
			</ProseSection>

			<ProseSection
				id="architecture"
				num="05 / Architecture"
				title="One screen, kept deliberately small"
			>
				<p>
					The app has one activity, one screen and one view model exposing a
					single state stream. Three Android data sources feed it: installed
					apps, TvProvider content and HDMI or AV inputs, plus a small store for
					the user&apos;s choices of app order, row order and hidden rows.
				</p>
				<p>
					A missing permission or a provider error is treated as content, not as
					a failure: it becomes a card on the hero banner explaining what to
					grant, and the apps still show. Logic that can be pure, such as which
					rows to build, which image to pick and how saved orders merge, lives
					in plain Kotlin objects covered by 42 JVM unit tests. There is no
					dependency injection framework, because there is only one screen to
					serve.
				</p>
			</ProseSection>

			<ProseSection
				id="takeover"
				num="06 / Becoming the home screen"
				title="The part the platform makes hard"
			>
				<p>
					AstroHome declares itself as a launcher in the standard way, but both
					Google TV and Android TV hide the setting that lets users choose a
					different home screen. Making the Home button open AstroHome requires
					disabling the stock launcher over ADB.
				</p>
				<p>
					The README treats that honestly: it gives the exact commands for
					Google TV and Android TV, the command to undo each one, and the side
					effects found on a real device, such as a one-time Wi-Fi re-login and
					remote buttons some manufacturers route through the stock launcher.
					For those buttons, AstroHome includes a remapper that can learn any
					key on the remote and launch any app with it.
				</p>
			</ProseSection>

			<ProseSection id="next" num="07 / Next" title="What is still open">
				<ul>
					<li>
						The beta interface is in Vietnamese. Translations are planned.
					</li>
					<li>
						It is verified on one physical Google TV and an Android 16 emulator.
						Other brands are in community testing.
					</li>
					<li>
						Apps that only publish through Google&apos;s partner program will
						stay invisible unless that data becomes public.
					</li>
				</ul>
			</ProseSection>
		</SubpageShell>
	);
}
