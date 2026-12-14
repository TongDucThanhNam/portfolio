import { createFileRoute } from "@tanstack/react-router";

import { ProseSection, SubpageShell } from "@/components/site/SubpageShell";

const PAGE_URL = "https://tongducthanhnam.id.vn/privacy";

export const Route = createFileRoute("/privacy")({
	head: () => ({
		meta: [
			{ title: "Privacy policy - Tong Duc Thanh Nam" },
			{
				name: "description",
				content:
					"How tongducthanhnam.id.vn and its subdomains handle data, cookies and advertising, including Google AdSense disclosures and opt-out options.",
			},
		],
		links: [{ rel: "canonical", href: PAGE_URL }],
	}),
	component: PrivacyPage,
});

function PrivacyPage() {
	return (
		<SubpageShell
			kicker="Privacy · Last updated 14 December 2026"
			title={
				<>
					Privacy policy<span className="text-rebar">.</span>
				</>
			}
			lede="This page explains what happens to your data when you visit tongducthanhnam.id.vn and the projects hosted on its subdomains. The short version: this portfolio has no accounts, no forms and no analytics, and advertising is limited to the optional rewarded ads described below."
		>
			<ProseSection id="who" num="01" title="Who runs this site">
				<p>
					This website is the personal portfolio of Tong Duc Thanh Nam, a
					software developer based in Ho Chi Minh City, Vietnam. The same person
					operates Nova Ark at{" "}
					<a href="https://tcg.tongducthanhnam.id.vn/">
						tcg.tongducthanhnam.id.vn
					</a>
					, a free card-pack game with its own{" "}
					<a href="https://tcg.tongducthanhnam.id.vn/privacy.html">
						privacy page in Vietnamese
					</a>{" "}
					that covers game saves in more detail.
				</p>
			</ProseSection>

			<ProseSection id="collect" num="02" title="What this portfolio collects">
				<ul>
					<li>
						<strong>No accounts, forms or analytics.</strong> The portfolio does
						not ask you to sign up, does not run an analytics script and does
						not set its own cookies.
					</li>
					<li>
						<strong>Hosting.</strong> The site is served by Cloudflare. Like any
						web host, Cloudflare processes technical request data such as your
						IP address, browser type and requested page to deliver the site and
						protect it from abuse, and may set strictly necessary security
						cookies. See the{" "}
						<a href="https://www.cloudflare.com/privacypolicy/">
							Cloudflare privacy policy
						</a>
						.
					</li>
					<li>
						<strong>Fonts.</strong> Some typefaces load from Google Fonts, so
						your browser contacts Google's servers when the page loads. See the{" "}
						<a href="https://policies.google.com/privacy">
							Google privacy policy
						</a>
						.
					</li>
					<li>
						<strong>Contact.</strong> If you email or call me using the links on
						this site, I use what you send only to reply and do not share it.
					</li>
				</ul>
			</ProseSection>

			<ProseSection id="ads" num="03" title="Advertising and cookies">
				<p>
					This domain is registered with Google AdSense. The portfolio pages do
					not currently show ads. Nova Ark may show optional rewarded ads
					through Google H5 Games Ads: a player chooses to watch an ad in
					exchange for one extra pack, and Google's ad script loads only after
					that choice.
				</p>
				<p>Where ads are shown on this domain or its subdomains:</p>
				<ul>
					<li>
						Third-party vendors, including Google, use cookies to serve ads
						based on a user's prior visits to this website or other websites.
					</li>
					<li>
						Google's use of advertising cookies enables it and its partners to
						serve ads to users based on their visit to this site and/or other
						sites on the Internet.
					</li>
					<li>
						You may opt out of personalized advertising by visiting{" "}
						<a href="https://www.google.com/settings/ads">Ads Settings</a>. You
						can also opt out of some third-party vendors' use of cookies for
						personalized advertising at{" "}
						<a href="https://www.aboutads.info/choices/">www.aboutads.info</a>.
					</li>
					<li>
						Learn more in{" "}
						<a href="https://policies.google.com/technologies/partner-sites">
							How Google uses information from sites or apps that use its
							services
						</a>
						.
					</li>
				</ul>
				<p>
					Where the law requires consent for advertising cookies, such as in the
					European Economic Area, the United Kingdom and Switzerland, a consent
					message is shown before personalized ads are used, and you can change
					your choice later. Choosing to watch a rewarded ad is not the same as
					consenting to personalized advertising.
				</p>
			</ProseSection>

			<ProseSection id="choices" num="04" title="Your choices">
				<ul>
					<li>
						You can block or delete cookies in your browser settings. The
						portfolio works without them.
					</li>
					<li>
						Nova Ark stores your collection only in your own browser. Clearing
						site data removes it, and you can export a backup from the game's
						settings first.
					</li>
					<li>
						This site is meant for a professional audience and is not directed
						at children.
					</li>
				</ul>
			</ProseSection>

			<ProseSection id="contact" num="05" title="Contact and changes">
				<p>
					Questions about this policy or your data:{" "}
					<a href="mailto:tongducthanhnam@gmail.com">
						tongducthanhnam@gmail.com
					</a>
					. If this policy changes, the date at the top of the page will change
					with it.
				</p>
			</ProseSection>
		</SubpageShell>
	);
}
