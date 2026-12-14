import { createFileRoute } from "@tanstack/react-router";

import {
	Figure,
	ProseSection,
	SubpageShell,
} from "@/components/site/SubpageShell";

const PAGE_URL = "https://tongducthanhnam.id.vn/projects/nova-ark";
const GAME_URL = "https://tcg.tongducthanhnam.id.vn/";
const GUIDE_URL = "https://tcg.tongducthanhnam.id.vn/huong-dan.html";
const IMG = "/images/projects/nova-ark";

export const Route = createFileRoute("/projects/nova-ark")({
	head: () => ({
		meta: [
			{ title: "Nova Ark: building a free card-pack opening game for the web" },
			{
				name: "description",
				content:
					"Case study: how I designed and built Nova Ark, a free browser game about opening card packs, with fair pull rates, save-safe rewards, a 3D opening table and a performance budget for low-end phones.",
			},
			{ property: "og:type", content: "article" },
			{
				property: "og:title",
				content: "Nova Ark: building a free card-pack opening game for the web",
			},
			{ property: "og:url", content: PAGE_URL },
		],
		links: [{ rel: "canonical", href: PAGE_URL }],
	}),
	component: NovaArkCaseStudy,
});

const tiers = [
	["Light (default)", "1.0", "750,000", "24"],
	["Medium", "1.25", "1,500,000", "100"],
	["High", "1.5", "3,000,000", "200"],
];

function NovaArkCaseStudy() {
	return (
		<SubpageShell
			kicker="Case study · Browser game · 2026"
			title={
				<>
					Nova Ark<span className="text-rebar">.</span> Opening packs, without
					the price tag.
				</>
			}
			lede={
				<>
					Nova Ark is a free browser game about the best part of a trading card
					game: tearing a pack and finding out what is inside. I designed and
					built it end to end: the card system, pull rates, save format, 3D
					opening table, performance budget and test suite. The interface is in
					Vietnamese, there is no account to create, and nothing is sold for
					real money.
				</>
			}
			meta={[
				{ label: "Role", value: "Solo: design, engineering, testing" },
				{
					label: "Stack",
					value: "React 19, TypeScript, Three.js, Vite, Bun",
				},
				{ label: "Hosting", value: "Static build on Cloudflare Workers" },
				{
					label: "Links",
					value: (
						<>
							<a
								href={GAME_URL}
								className="border-b border-rebar hover:text-rebar"
							>
								Play the game
							</a>
							{" · "}
							<a
								href={GUIDE_URL}
								className="border-b border-rebar hover:text-rebar"
							>
								Player guide
							</a>
							<span className="block font-mono text-[0.58rem] uppercase tracking-[0.1em] text-ink-soft">
								Vietnamese interface
							</span>
						</>
					),
				},
			]}
		>
			<div className="px-pad-x pb-[clamp(40px,6vw,80px)]">
				<Figure
					src={`${IMG}/cards-spread.webp`}
					alt="Five Nova Ark cards: Abyss Knight, Frost Librarian, Greenleaf Herbalist, Lamplighter and Gilded Thief, each with cost, attack, health and a skill."
					width={1708}
					height={509}
					caption="Five of the 20 original characters, captured from the live game. Every card carries a cost, ATK, HP and one skill."
					dark
				/>
			</div>

			<ProseSection
				id="why"
				num="01 / Why build it"
				title="The pack is the product"
			>
				<p>
					Most of the excitement in a physical card game happens before a single
					match is played: the tear, the stack of cards face down, the slow
					reveal and the hope for a rare one. Digital versions usually attach
					that moment to a shop. I wanted to keep the ritual and remove the
					purchase.
				</p>
				<p>
					That goal turned into three product rules that shaped every later
					decision:
				</p>
				<ul>
					<li>
						<strong>Free by default.</strong> Every device gets three packs per
						day. They do not stack, so there is no pressure to log in every day
						to avoid losing something.
					</li>
					<li>
						<strong>Honest odds.</strong> Pull rates are fixed in code and
						written down for players, not tuned per user.
					</li>
					<li>
						<strong>A reward is never lost or granted twice.</strong> Closing
						the tab, reloading or skipping an animation must not change what a
						player owns.
					</li>
				</ul>
			</ProseSection>

			<ProseSection
				id="cards"
				num="02 / Card system"
				title="Twenty original characters, designed for a battle mode that comes later"
			>
				<p>
					The set has 20 characters, numbered 001 to 020, plus six special
					printings: four alternate-art versions and two full-art ultra rares.
					The album therefore tracks 26 printings, while the set-completion goal
					counts the 20 base characters. Names, abilities and stats are original
					to the project. The illustrations come from my own AI image pipeline
					and are selected by hand. Card frames are baked offline from one
					painted template, recoloured for each element and rarity, while names,
					stats and skill text stay live HTML on top, so the text remains sharp
					at any size.
				</p>
				<p>
					Each character is a <strong>unit</strong> with a summon cost (1–7),
					attack (1–6), health (1–6) and one skill that triggers at one of five
					moments: on deploy, passively, on attack, at the end of a turn, or
					when defeated. Small numbers were deliberate. Combos should come from
					order and position, not from damage values in the hundreds. Rarity
					does not decide power: a common card can be the right play.
				</p>
				<p>
					The battle mode itself is not built yet, and I treat the current stats
					as a draft that still needs balancing through real matches. Card faces
					are printed in English, detailed descriptions are in Vietnamese, and
					both read from a single source file, so the two can never disagree.
				</p>
				<Figure
					src={`${IMG}/card-frost-librarian.webp`}
					alt="Frost Librarian card: cost 4, rare, skill Frozen Page silences the enemy passive in this lane until next turn ends, 2 ATK, 5 HP."
					width={480}
					height={661}
					caption="Frost Librarian (rare): a lane-based skill written for the future battle mode."
					narrow
				/>
			</ProseSection>

			<ProseSection
				id="odds"
				num="03 / Pull rates"
				title="Odds a player can check"
			>
				<p>Every Nova Ark pack contains exactly ten units:</p>
				<ul>
					<li>5 commons, 3 rares and 1 super rare;</li>
					<li>
						1 top slot: the standard SSR (88%), an alternate-art SSR (10%) or an
						ultra rare (2%).
					</li>
				</ul>
				<p>
					Within the top slot, each of the two ultra rares has a 1% chance and
					each of the four alternate arts has 2.5%. The rates live next to the
					pack definition and are covered by unit tests, so a change to the odds
					shows up in review instead of slipping through. The same numbers
					appear in the <a href={GUIDE_URL}>player guide</a>.
				</p>
			</ProseSection>

			<ProseSection
				id="saves"
				num="04 / Rewards and saves"
				title="Roll first, animate second"
			>
				<p>
					The most important engineering decision is invisible. When a player
					opens a pack, the game engine rolls the ten cards and writes them to
					the save <strong>before</strong> any animation starts. The 3D table
					only presents a result that already exists. Closing the overlay,
					reloading mid-reveal or flipping everything at once cannot re-roll or
					grant a pack twice, because no reward logic runs during the animation.
				</p>
				<p>
					Saves live in the browser's local storage. There is no account, so the
					format has to survive on its own:
				</p>
				<ul>
					<li>
						The save is versioned and validated with a schema. Older versions
						migrate forward exactly once, including an earlier card catalog
						whose IDs map deterministically onto the new characters.
					</li>
					<li>
						A save that fails validation is never silently overwritten. The
						player sees a warning and can keep playing temporarily, export the
						data, or confirm a reset.
					</li>
					<li>
						Two open tabs cannot spend the same pack: writes are coordinated
						across tabs and the other tab updates when storage changes.
					</li>
					<li>Players can export and import their collection as a file.</li>
				</ul>
				<p>
					The trade-off is clear: without a server, a determined player can edit
					their own save. For a free game with nothing to sell, I chose zero
					sign-up and offline play over server-side anti-cheat.
				</p>
			</ProseSection>

			<ProseSection
				id="table"
				num="05 / The opening table"
				title="A ritual that works with a mouse, a thumb or a keyboard"
			>
				<p>
					The opening sequence is short and fixed: tear the pack, draw the
					face-down stack, let it turn over, then reveal cards one by one.
					Dragging the top card upward peeks at the next one; past 20% of the
					card's height it commits, and releasing earlier snaps it back. There
					are no confirmation steps in between.
				</p>
				<p>
					The pack is a Three.js scene; the cards themselves are regular DOM
					elements so their text stays sharp and accessible. The handoff between
					the two has to line up exactly, or a card visibly jumps when it leaves
					the pack. Touch, keyboard, pointer cancellation and the reduced-motion
					setting all follow the same path. Without WebGL, the game falls back
					to a simple mode that still opens all ten cards.
				</p>
				<Figure
					src={`${IMG}/album-ui.webp`}
					alt="The Nova Ark collection screen in Vietnamese, showing 26 of 26 printings, 26 total cards, 0 duplicates and 3 packs opened."
					width={1600}
					height={622}
					caption="The collection overlay (Vietnamese UI). Album, history and settings open as overlays, so a pack in progress is never unmounted."
					dark
				/>
			</ProseSection>

			<ProseSection
				id="performance"
				num="06 / Performance"
				title="Start light, earn the effects"
			>
				<p>
					Many players are on mid-range Android phones, so the game never
					assumes a device is strong. CPU core count and memory hints can only
					cap the highest quality tier; they say little about the GPU. Every
					device starts on the light tier and has to earn the next one.
				</p>
				<div className="overflow-x-auto">
					<table className="w-full min-w-[480px] border-collapse text-left text-sm">
						<caption className="mb-3 text-left font-mono text-[0.6rem] uppercase tracking-[0.1em] text-ink-soft">
							Render budget per tier (all tiers cap 3D at 60 FPS)
						</caption>
						<thead>
							<tr className="border-b border-ink/30 font-mono text-[0.6rem] uppercase tracking-[0.08em]">
								<th className="py-2 pr-4 font-normal">Tier</th>
								<th className="py-2 pr-4 font-normal">Max DPR</th>
								<th className="py-2 pr-4 font-normal">Max canvas pixels</th>
								<th className="py-2 font-normal">Particles</th>
							</tr>
						</thead>
						<tbody>
							{tiers.map(([tier, dpr, pixels, particles]) => (
								<tr key={tier} className="border-b border-ink/15">
									<td className="py-2 pr-4 text-ink">{tier}</td>
									<td className="py-2 pr-4">{dpr}</td>
									<td className="py-2 pr-4">{pixels}</td>
									<td className="py-2">{particles}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p>
					A tier is raised only after at least 180 frames with headroom: three
					60-frame windows averaging 18 ms or less per frame, with CPU render
					submission at 6 ms or less and no more than one frame over 25 ms per
					window. Shaders for the next tier compile in the background while the
					current one keeps rendering. The game drops a tier if a window
					averages over 20 ms or overloaded frames add up to about 350 ms, and a
					tier that caused trouble is not retried in the same session, which
					prevents effects from flickering on and off.
				</p>
				<p>
					The renderer also sleeps when nothing moves (after one second on the
					light tier) and whenever the tab is hidden. Two targeted optimizations
					on the sealed pack:
				</p>
				<ul>
					<li>
						Not sending inner faces and fully transparent layers to the GPU
						while the pack is closed cut a sealed pack from 9 to 4 draw calls
						and from 26,754 to 13,376 triangles per frame.
					</li>
					<li>
						While tearing, only the changed rows of vertices and normals are
						uploaded. In a half-tear test this moved 294,840 bytes instead of
						2,190,240, about 86.5% less.
					</li>
				</ul>
				<p>
					These numbers measure work removed, not frame rate gained. I have not
					yet measured on a real low-end phone, and I don't publish a minimum
					spec until I have.
				</p>
			</ProseSection>

			<ProseSection
				id="ads"
				num="07 / Monetization"
				title="An optional ad, never a toll"
			>
				<p>
					The only planned revenue inside the game is a rewarded ad through
					Google's H5 Games Ads (the Ad Placement API). A player who has used
					the free packs can choose to watch an ad for one extra pack. The
					integration is built and tested, and stays off behind a public
					configuration switch until the ad account and privacy settings are
					ready.
				</p>
				<ul>
					<li>
						Google's script loads only after the player asks for an ad; just
						visiting the game sends nothing to an ad network.
					</li>
					<li>
						The extra pack is granted only when the ad reports it was fully
						viewed. Clicks, timers and dismissals never grant anything.
					</li>
					<li>
						The table pauses and mutes, and any open dialog closes before the ad
						appears, so nothing covers it.
					</li>
					<li>No interstitials and no banners inside the play area.</li>
				</ul>
			</ProseSection>

			<ProseSection
				id="testing"
				num="08 / Testing"
				title="Testing the build players actually get"
			>
				<p>
					Unit tests with Bun cover the engine, the catalog, pull rates and save
					migration. Browser tests with Playwright run against the production
					build, not the dev server, at five viewports: 1440×1000, 1366×768,
					390×844, 320×740 and 844×390 landscape.
				</p>
				<p>
					The performance suite emulates a weak device (2 threads, 2 GB memory
					hint, device pixel ratio 3 and a 6× CPU slowdown) and checks pixel and
					frame budgets, renderer sleep and wake, that exactly ten cards are
					saved once, and that no JavaScript errors occur. I review screenshots
					by eye as well, because an assertion can pass while a card covers a
					button. CPU slowdown does not imitate a weak GPU, heat or battery
					limits, which is why real-device measurement is still on my list.
				</p>
			</ProseSection>

			<ProseSection
				id="next"
				num="09 / What's next"
				title="Lessons and next steps"
			>
				<ul>
					<li>
						<strong>Write rules before features.</strong> Writing "roll before
						animation" down early made every later feature (reload, multi-tab,
						ads) easier to reason about.
					</li>
					<li>
						<strong>Measure budgets, not vibes.</strong> Draw calls, triangles
						and bytes uploaded are numbers I can defend; "it feels smooth on my
						laptop" is not.
					</li>
					<li>
						<strong>Next:</strong> a battle prototype to decide between four and
						five lanes on a phone screen, balancing the draft stats through real
						matches, and measurements on a real low-end Android device.
					</li>
				</ul>
				<p>
					<a href={GAME_URL}>Play Nova Ark</a> (free, Vietnamese interface) or
					read the <a href={GUIDE_URL}>player guide</a>. Questions about the
					build are welcome through the <a href="/#contact">contact section</a>.
				</p>
			</ProseSection>
		</SubpageShell>
	);
}
