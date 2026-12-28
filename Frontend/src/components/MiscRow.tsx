import { TableCell, TableRow } from '@/components/ui/table';
import type { MiscItem } from '@/lib/types.tsx';
import ListingActions from '@/components/ListingActions.tsx';
import MiscLabel from '@/components/MiscLabel.tsx';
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
			<TableCell className="whitespace-normal">
				<MiscLabel
					label={item.label}
					fallback={product.name}
					onRename={onRename}
				/>
				<span className="text-xs text-muted-foreground">Misc</span>
			</TableCell>
			<TableCell className="whitespace-normal">
				<ProductSummary product={product} />
			</TableCell>
			<TableCell>
				<WeightPicker entry={item} onChange={onSizeChange} />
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

export default MiscRow;
