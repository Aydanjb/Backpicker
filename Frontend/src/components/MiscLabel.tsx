import { useState } from 'react';
import { IconPencil } from '@tabler/icons-react';

interface Props {
	label: string;
	fallback: string;
	onRename: (label: string) => void;
}

function MiscLabel({ label, fallback, onRename }: Props) {
	const [draft, setDraft] = useState<string | null>(null);

	if (draft !== null) {
		const commit = () => {
			onRename(draft.trim() || fallback);
			setDraft(null);
		};

		return (
			<input
				autoFocus
				value={draft}
				onChange={(e) => setDraft(e.target.value)}
				onBlur={commit}
				onKeyDown={(e) => {
					if (e.key === 'Enter') commit();
					if (e.key === 'Escape') setDraft(null);
				}}
				aria-label="Item name"
				className="w-full rounded-md border border-input bg-transparent px-2 py-1 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
			/>
		);
	}

	return (
		<button
			type="button"
			onClick={() => setDraft(label)}
			title="Rename"
			className="group flex w-full items-start gap-1.5 text-left font-medium"
		>
			<span className="min-w-0 break-words">{label}</span>
			<IconPencil className="mt-0.5 size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
		</button>
	);
}

export default MiscLabel;
