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
	if (!entry) return <EmptyRow slot={slot} />;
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
