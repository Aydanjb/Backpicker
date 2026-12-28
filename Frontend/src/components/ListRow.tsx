import { Link } from 'react-router';
import type { KitEntry, Slot } from '@/lib/types.tsx';
import EmptyRow from './EmptyRow';
import FilledRow from '@/components/FilledRow.tsx';

interface props {
	slot: Slot;
	entry: KitEntry | undefined;
	onSizeChange: (size: string) => void;
	onRemove: () => void;
}
function ListRow({ slot, entry, onSizeChange, onRemove }: props) {
	const to = `/products/${slot.label}`;

	if (!entry)
		return (
			<EmptyRow
				label={
					<Link to={to} className="font-medium hover:underline">
						{slot.label}
					</Link>
				}
				to={to}
				action={`Add a ${slot.label.toLowerCase()}`}
			/>
		);

	return (
		<FilledRow
			slot={slot}
			entry={entry}
			onSizeChange={onSizeChange}
			onRemove={onRemove}
		/>
	);
}

export default ListRow;
