import { Link } from 'react-router';
import { TableCell, TableRow } from '@/components/ui/table';
import type { KitEntry, Slot } from '@/lib/types';
import ListingActions from '@/components/ListingActions.tsx';
import ProductSummary from '@/components/ProductSummary.tsx';
import RetailerLogo from '@/components/RetailerLogo.tsx';
import WeightPicker from '@/components/WeightPicker.tsx';
import { formatPrice } from '@/lib/utils.ts';

interface props {
	slot: Slot;
	entry: KitEntry;
	onSizeChange: (size: string) => void;
	onRemove: () => void;
}

function FilledRow({ slot, entry, onSizeChange, onRemove }: props) {
	const { product } = entry;

	return (
		<TableRow>
			<TableCell className="whitespace-normal">
				<Link
					to={`/products/${slot.label}`}
					className="font-medium hover:underline"
				>
					{slot.label}
				</Link>
			</TableCell>
			<TableCell className="whitespace-normal">
				<ProductSummary product={product} />
			</TableCell>
			<TableCell>
				<WeightPicker entry={entry} onChange={onSizeChange} />
			</TableCell>
			<TableCell className="font-semibold text-green-700 tabular-nums">
				{formatPrice(product.priceCents)}
			</TableCell>
			<TableCell>
				<RetailerLogo retailer={product.retailer} />
			</TableCell>
			<TableCell>
				<ListingActions product={product} onRemove={onRemove} />
			</TableCell>
		</TableRow>
	);
}

export default FilledRow;
