import { Link } from 'react-router';
import { TableCell, TableRow } from '@/components/ui/table';
import type { KitEntry, Slot } from '@/lib/types';
import { Button } from './ui/button';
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
			<TableCell className="capitalize underline">
				<Link to={`/products/${slot.label}`}>{slot.label}</Link>
			</TableCell>
			<TableCell>
				<ProductSummary product={product} />
			</TableCell>
			<TableCell>
				<WeightPicker entry={entry} onChange={onSizeChange} />
			</TableCell>
			<TableCell className="font-bold text-green-600">
				{formatPrice(product.priceCents)}
			</TableCell>
			<TableCell>
				<div className="flex flex-row gap-6">
					<a href={product.link}>
						<RetailerLogo retailer={product.retailer} />
					</a>
					<div className="space-x-2">
						<a href={product.link}>
							<Button className="bg-green-600">Buy</Button>
						</a>
						<Button variant="destructive" onClick={onRemove}>
							Remove
						</Button>
					</div>
				</div>
			</TableCell>
		</TableRow>
	);
}

export default FilledRow;
