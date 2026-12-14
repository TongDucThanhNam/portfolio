import type { ReactNode } from "react";

import { Footer } from "@/components/nam-portfolio/layout";

const navLinks = [
	{ href: "/projects", label: "Case studies" },
	{ href: "/#projects", label: "Work" },
	{ href: "/#contact", label: "Contact" },
];

export function SubpageShell({
	kicker,
	title,
	lede,
	meta,
	children,
}: {
	kicker: string;
	title: ReactNode;
	lede: ReactNode;
	meta?: { label: string; value: ReactNode }[];
	children: ReactNode;
}) {
	return (
		<div className="relative min-h-screen overflow-x-clip bg-bone text-ink [&_:is(a,button,summary):focus-visible]:outline-2 [&_:is(a,button,summary):focus-visible]:outline-offset-4 [&_:is(a,button,summary):focus-visible]:outline-rebar">
			<a
				className="fixed left-pad-x top-3 z-[120] -translate-y-[160%] rounded-pill bg-ink px-[18px] py-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper transition-transform duration-250 ease-fluid focus:translate-y-0"
				href="#page-main"
			>
				Skip to content
			</a>
			<header className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 px-pad-x py-5 font-mono text-[0.62rem] uppercase tracking-[0.12em]">
				<a href="/" className="min-h-11 content-center hover:text-rebar">
					Tong Duc Thanh Nam
				</a>
				<nav aria-label="Site">
					<ul className="flex flex-wrap gap-x-6 gap-y-1">
						{navLinks.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									className="inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-rebar"
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</header>

			<main id="page-main" tabIndex={-1}>
				<div className="px-pad-x pb-12 pt-[clamp(48px,8vw,112px)]">
					<p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-rebar">
						{kicker}
					</p>
					<h1 className="mt-6 max-w-[18ch] font-['Archivo_Variable'] text-[clamp(2.6rem,7vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.06em]">
						{title}
					</h1>
					<p className="mt-8 max-w-[60ch] text-[clamp(1rem,1.4vw,1.2rem)] leading-8 text-ink-soft">
						{lede}
					</p>
					{meta && (
						<dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-ink/30 pt-5 sm:grid-cols-2 lg:grid-cols-4">
							{meta.map((item) => (
								<div key={item.label}>
									<dt className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink-soft">
										{item.label}
									</dt>
									<dd className="mt-2 text-sm leading-6">{item.value}</dd>
								</div>
							))}
						</dl>
					)}
				</div>
				{children}
			</main>

			<Footer backHref="#page-main" />
		</div>
	);
}

export function ProseSection({
	id,
	num,
	title,
	children,
}: {
	id: string;
	num: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<section
			id={id}
			aria-labelledby={`${id}-title`}
			className="grid scroll-mt-8 gap-6 border-t border-ink/20 px-pad-x py-[clamp(40px,6vw,80px)] lg:grid-cols-[minmax(180px,0.32fr)_1fr]"
		>
			<p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-rebar">
				{num}
			</p>
			<div className="max-w-[68ch]">
				<h2
					id={`${id}-title`}
					className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.03em]"
				>
					{title}
				</h2>
				<div className="mt-6 grid gap-5 text-[1rem] leading-8 text-ink-soft [&_a]:border-b [&_a]:border-rebar [&_a]:text-ink [&_a:hover]:text-rebar [&_code]:rounded-sm [&_code]:bg-bone-deep [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-ink [&_h3]:mt-4 [&_h3]:font-['Archivo_Variable'] [&_h3]:text-xl [&_h3]:font-medium [&_h3]:tracking-[-0.02em] [&_h3]:text-ink [&_li]:pl-1 [&_ol]:grid [&_ol]:list-decimal [&_ol]:gap-2 [&_ol]:pl-6 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2 [&_ul]:pl-6">
					{children}
				</div>
			</div>
		</section>
	);
}

export function Figure({
	src,
	alt,
	width,
	height,
	caption,
	dark = false,
	narrow = false,
}: {
	src: string;
	alt: string;
	width: number;
	height: number;
	caption: string;
	dark?: boolean;
	narrow?: boolean;
}) {
	return (
		<figure className={narrow ? "my-4 max-w-[300px]" : "my-4"}>
			<img
				src={src}
				alt={alt}
				width={width}
				height={height}
				loading="lazy"
				decoding="async"
				className={
					dark
						? "h-auto w-full rounded-md bg-ink"
						: "h-auto w-full rounded-md border border-ink/15"
				}
			/>
			<figcaption className="mt-3 font-mono text-[0.62rem] leading-5 tracking-[0.04em] text-ink-soft">
				{caption}
			</figcaption>
		</figure>
	);
}
