import { selectedWeight } from '@/lib/kit.ts';
import type { KitEntry } from '@/lib/types.tsx';
import { formatWeight, formatWeights } from '@/lib/utils.ts';

interface Props {
	entry: KitEntry;
	onChange: (size: string) => void;
}

function WeightPicker({ entry, onChange }: Props) {
	const { weights } = entry.product;
	if (weights.length <= 1) return <>{formatWeights(weights)}</>;

	return (
		<select
			value={selectedWeight(entry)?.size}
			onChange={(e) => onChange(e.target.value)}
			aria-label="Size"
			className="rounded-md border border-input bg-transparent px-2 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
		>
			{weights.map((w) => (
				<option key={w.size} value={w.size}>
					{w.size || 'Standard'} · {formatWeight(w.grams)}
				</option>
			))}
		</select>
	);
}

export default WeightPicker;
