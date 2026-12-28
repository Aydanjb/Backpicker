import { TableCell, TableRow } from '@/components/ui/table';
import type { MiscItem } from '@/lib/types.tsx';
import { Button } from './ui/button';
import ProductSummary from '@/components/ProductSummary.tsx';
import RetailerLogo from '@/components/RetailerLogo.tsx';
import WeightPicker from '@/components/WeightPicker.tsx';
import { formatPrice } from '@/lib/utils.ts';

interface Props {
	item: MiscItem;
	onRename: (label: string) => void;
	onSizeChange: (size: string) => void;
	onRemove: () => void;
}

function MiscRow({ item, onRename, onSizeChange, onRemove }: Props) {
	const { product } = item;

	return (
		<TableRow>
			<TableCell>
				<input
					value={item.label}
					onChange={(e) => onRename(e.target.value)}
					onBlur={() => {
						if (!item.label.trim()) onRename(product.name);
					}}
					aria-label="Item name"
					className="w-40 rounded-md border border-input bg-transparent px-2 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
				/>
			</TableCell>
			<TableCell>
				<ProductSummary product={product} />
			</TableCell>
			<TableCell>
				<WeightPicker entry={item} onChange={onSizeChange} />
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

export default MiscRow;
