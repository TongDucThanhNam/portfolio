import type { ReactNode } from "react";

export const SITE_URL = "https://tongducthanhnam.id.vn";

export function caseStudyHead({
	slug,
	title,
	description,
}: {
	slug: string;
	title: string;
	description: string;
}) {
	const url = `${SITE_URL}/projects/${slug}`;
	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:type", content: "article" },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: url },
		],
		links: [{ rel: "canonical", href: url }],
	};
}

export function MetaLinks({
	links,
	note,
}: {
	links: { href: string; label: string }[];
	note?: string;
}) {
	return (
		<>
			{links.map((link, index) => (
				<span key={link.href}>
					{index > 0 && " · "}
					<a
						href={link.href}
						className="border-b border-rebar hover:text-rebar"
					>
						{link.label}
					</a>
				</span>
			))}
			{note && (
				<span className="block font-mono text-[0.58rem] uppercase tracking-[0.1em] text-ink-soft">
					{note}
				</span>
			)}
		</>
	);
}

export function DataTable({
	caption,
	head,
	rows,
	wide = false,
}: {
	caption: string;
	head: string[];
	rows: ReactNode[][];
	wide?: boolean;
}) {
	return (
		<div className="overflow-x-auto">
			<table
				className={
					wide
						? "w-full min-w-[600px] border-collapse text-left text-sm"
						: "w-full min-w-[480px] border-collapse text-left text-sm"
				}
			>
				<caption className="mb-3 text-left font-mono text-[0.6rem] uppercase tracking-[0.1em] text-ink-soft">
					{caption}
				</caption>
				<thead>
					<tr className="border-b border-ink/30 font-mono text-[0.6rem] uppercase tracking-[0.08em]">
						{head.map((cell) => (
							<th key={cell} className="py-2 pr-4 font-normal last:pr-0">
								{cell}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, rowIndex) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static table rows
						<tr key={rowIndex} className="border-b border-ink/15">
							{row.map((cell, cellIndex) => (
								<td
									// biome-ignore lint/suspicious/noArrayIndexKey: static table cells
									key={cellIndex}
									className={
										cellIndex === 0
											? "py-2 pr-4 text-ink last:pr-0"
											: "py-2 pr-4 last:pr-0"
									}
								>
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export function Lead({ children }: { children: ReactNode }) {
	return <div className="px-pad-x pb-[clamp(40px,6vw,80px)]">{children}</div>;
}
