import type { Product, Slot } from '@/lib/types.tsx';
import EmptyRow from './EmptyRow';
import FilledRow from '@/components/FilledRow.tsx';

interface props {
	slot: Slot;
	product: Product | undefined;
	onRemove: () => void;
}
function ListRow({ slot, product, onRemove }: props) {
	if (!product) return <EmptyRow slot={slot} />;
	return <FilledRow slot={slot} product={product} onRemove={onRemove} />;
}

export default ListRow;
