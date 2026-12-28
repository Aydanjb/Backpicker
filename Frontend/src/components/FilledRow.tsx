import { Link } from 'react-router';
import { TableCell, TableRow } from '@/components/ui/table';
import type { Product, Slot } from '@/lib/types';
import { Button } from './ui/button';
import ProductSummary from '@/components/ProductSummary.tsx';
import RetailerLogo from '@/components/RetailerLogo.tsx';
import { formatPrice, formatWeights } from '@/lib/utils.ts';

interface props {
	slot: Slot;
	product: Product;
	onRemove: () => void;
}

function FilledRow({ slot, product, onRemove }: props) {
	return (
		<TableRow>
			<TableCell className="capitalize underline">
				<Link to={`/products/${slot.label}`}>{slot.label}</Link>
			</TableCell>
			<TableCell>
				<ProductSummary product={product} />
			</TableCell>
			<TableCell>{formatWeights(product.weights)}</TableCell>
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
