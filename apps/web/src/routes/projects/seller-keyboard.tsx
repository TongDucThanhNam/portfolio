import { createFileRoute } from "@tanstack/react-router";

import {
	caseStudyHead,
	DataTable,
	MetaLinks,
} from "@/components/site/CaseStudyParts";
import { ProseSection, SubpageShell } from "@/components/site/SubpageShell";

const REPO = "https://github.com/TongDucThanhNam/SellerKeyboard";
const STORE =
	"https://play.google.com/store/apps/details?id=com.terasumi.sellerkeyboard";

export const Route = createFileRoute("/projects/seller-keyboard")({
	head: () =>
		caseStudyHead({
			slug: "seller-keyboard",
			title:
				"Seller Keyboard: a privacy-first Android keyboard for online sellers",
			description:
				"Case study: designing Seller Keyboard, a published Android keyboard that turns repeated customer replies into reviewed templates, with strict privacy rules for a privileged input method and a 40-scenario benchmark against Gboard.",
		}),
	component: SellerKeyboardCaseStudy,
});

const benchmarkRows = [
	["Gboard", "40/40", "41", "7,737 ms"],
	["Seller Keyboard, default", "40/40", "41", "7,276 ms"],
	["Seller Keyboard, customised", "40/40", "8", "5,268 ms"],
];

const calculatorRows = [
	["Discounted price", "price × (1 − discount rate)"],
	["Price for a target margin", "cost ÷ (1 − margin rate)"],
	["Platform fee", "gross × fee rate"],
	["Shipping per item", "total shipping ÷ quantity"],
	["Profit estimate", "revenue − cost − platform fee − shipping"],
];

function SellerKeyboardCaseStudy() {
	return (
		<SubpageShell
			kicker="Case study · Android keyboard · 2024–2026"
			title={
				<>
					Seller Keyboard<span className="text-rebar">.</span> The same reply,
					fewer taps.
				</>
			}
			lede={
				<>
					Small online shops answer the same questions all day: price, sizes,
					shipping, bank details, tracking numbers. Seller Keyboard is an
					Android keyboard that turns those answers into templates the seller
					can insert in any chat app. Because a keyboard sees everything a
					person types, most of the engineering went into deciding what it must
					never see, keep or send.
				</>
			}
			meta={[
				{ label: "Role", value: "Solo: product, Android, release" },
				{
					label: "Stack",
					value: "Kotlin, Jetpack Compose, Room, Android IME APIs",
				},
				{ label: "Runs on", value: "Android 8.0+ (API 26)" },
				{
					label: "Links",
					value: (
						<MetaLinks
							links={[
								{ href: STORE, label: "Google Play" },
								{ href: REPO, label: "Source" },
							]}
							note="Published · 100+ downloads"
						/>
					),
				},
			]}
		>
			<ProseSection
				id="problem"
				num="01 / The job"
				title="Sellers retype the same answers all day"
			>
				<p>
					A seller on a marketplace or a social chat app spends a large part of
					the day writing variations of the same few messages. Copying from a
					notes app works, but it means switching apps, finding the right text
					and editing the customer&apos;s name or price by hand every time.
				</p>
				<p>
					A keyboard is the one tool that is already open in every chat app. So
					instead of another app to switch to, the templates, a calculator for
					prices and margins, and saved product images live inside the keyboard
					itself.
				</p>
			</ProseSection>

			<ProseSection
				id="templates"
				num="02 / Templates"
				title="Fast to insert, impossible to send half-finished"
			>
				<p>
					A template can contain variables such as a name, a price or an order
					number. The keyboard will not insert it until every required variable
					has a value and the seller has seen the final text. The insert happens
					in one step, and pressing Backspace right after it undoes the whole
					insert, but only while the text after the cursor is still exactly what
					was inserted.
				</p>
				<p>
					The keyboard never presses Send. It only puts a draft in the text
					field, so the seller always reviews the message before a customer sees
					it. When a chat app accepts images, saved product photos can be
					inserted directly; when it does not, the keyboard falls back to the
					product text and link instead of failing silently.
				</p>
				<p>
					Product photos are only accepted from secure HTTPS sources and after
					the seller confirms they are allowed to use them. The local cache for
					shared images is capped at five files.
				</p>
			</ProseSection>

			<ProseSection
				id="privacy"
				num="03 / Privacy"
				title="A keyboard has to earn its access"
			>
				<p>
					An input method on Android can read passwords, one-time codes and
					private messages. I wrote the privacy rules as a contract before
					adding features. Every feature asks one central component what it is
					allowed to do in the current text field, and if the answer is unclear
					the default is no.
				</p>
				<ul>
					<li>
						<strong>Sensitive mode.</strong> In password and one-time-code
						fields, in apps that opt out of writing tools, and in apps the
						seller marks as private, the keyboard turns off suggestions,
						learning, clipboard history, seller tools, translation and voice.
					</li>
					<li>
						<strong>No passive reading.</strong> The keyboard only works with
						text the seller types, selects or explicitly chooses. It does not
						use accessibility services or screen reading, and it does not read
						notifications or incoming messages.
					</li>
					<li>
						<strong>Bounded clipboard.</strong> History keeps 20 recent items
						for at most 30 days, and clips the system marks as sensitive are
						rejected.
					</li>
					<li>
						<strong>Clean logs.</strong> Logs and crash reports may contain
						feature states, durations and error types, never typed text,
						templates or clipboard content.
					</li>
				</ul>
				<h3>When a library broke the rule</h3>
				<p>
					On-device translation used Google&apos;s ML Kit. During testing, its
					bundled native translator was observed writing the full source text to
					the system log, in debug and release builds alike. That would have
					broken the logging rule for anyone who used translation.
				</p>
				<p>
					The fix raises the native log threshold only around each translation
					and restores it on success, failure, cancellation and teardown.
					Android only offers the API to set and restore that threshold from
					Android 11, so on Android 8 to 10 translation is simply turned off.
					Removing a feature on older phones was the honest trade-off; leaking
					what people type was not.
				</p>
			</ProseSection>

			<ProseSection
				id="calculator"
				num="04 / Calculator"
				title="Money maths a seller can trust"
			>
				<p>
					The built-in seller calculator uses decimal arithmetic rather than
					floating point, rounds half up, and shows Vietnamese đồng as whole
					numbers with dot grouping. It answers the questions sellers ask most
					often while quoting a price:
				</p>
				<DataTable
					caption="Seller calculator tools · estimates, not accounting advice"
					head={["Tool", "Formula"]}
					rows={calculatorRows}
				/>
				<p>
					A negative profit is allowed, because it is useful to see, while a
					negative price or cost is rejected. A target margin of 100% or more is
					refused rather than producing a division by zero.
				</p>
			</ProseSection>

			<ProseSection
				id="benchmark"
				num="05 / Measuring it"
				title="80% fewer taps, measured the same way every time"
			>
				<p>
					To check whether templates actually save effort, I wrote 40
					privacy-safe scenarios that cover greetings, prices, discounts,
					shipping, order status, returns, payment, address reuse, bilingual
					replies and calculator quotes. Each run starts with an empty text
					field, drives the keyboard with real touch events at a fixed pace, and
					verifies the final text by its hash.
				</p>
				<DataTable
					caption="Android 16 emulator · 40 scenarios · median per message"
					head={["Mode", "Exact drafts", "Taps and keys", "Time"]}
					rows={benchmarkRows}
				/>
				<p>
					With templates set up, the median message needed 8 interactions
					instead of 41, 80.49% fewer, and took 31.91% less time than Gboard.
					All 120 drafts matched their expected hashes, nothing was sent
					automatically, and no template was inserted with a missing variable.
				</p>
				<p>
					The limits are written next to the result: this is an emulator with
					scripted touches, not people on physical phones, so it measures the
					number of steps more reliably than real-world speed.
				</p>
			</ProseSection>

			<ProseSection id="lessons" num="06 / Lessons" title="What I would keep">
				<ul>
					<li>
						Write the privacy contract first. Features are easier to design when
						the forbidden list already exists.
					</li>
					<li>
						Verify third-party libraries against your own rules. The translation
						leak would not have been caught by reading documentation.
					</li>
					<li>
						Measure against the tool people already use. Beating the
						keyboard&apos;s own default mode would have proved nothing.
					</li>
				</ul>
			</ProseSection>
		</SubpageShell>
	);
}
