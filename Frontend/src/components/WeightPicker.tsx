import { selectedWeight } from '@/lib/kit.ts';
import type { KitEntry } from '@/lib/types.tsx';
import { formatWeight, formatWeights } from '@/lib/utils.ts';

interface Props {
	entry: KitEntry;
	onChange: (size: string) => void;
}

function WeightPicker({ entry, onChange }: Props) {
	const { weights } = entry.product;
	if (weights.length <= 1)
		return <span className="tabular-nums">{formatWeights(weights)}</span>;

	const current = selectedWeight(entry);

	return (
		<select
			value={current?.size}
			onChange={(e) => onChange(e.target.value)}
			aria-label="Size"
			title={current ? sizeLabel(current.size) : undefined}
			className="h-8 w-full truncate rounded-md border border-input bg-transparent px-2 text-sm tabular-nums outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
		>
			{weights.map((w) => (
				<option key={w.size} value={w.size}>
					{formatWeight(w.grams)} · {sizeLabel(w.size)}
				</option>
			))}
		</select>
	);
}

function sizeLabel(size: string) {
	return size || 'Standard';
}

export default WeightPicker;
