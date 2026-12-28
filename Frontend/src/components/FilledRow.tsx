import { TableCell, TableRow } from '@/components/ui/table';
import type { Product, Slot } from '@/lib/types';
import { Button } from './ui/button';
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
				<a href="">{slot.label}</a>
			</TableCell>
			<TableCell>
				<div className="flex flex-row items-center gap-2">
					{product.image && (
						<img
							src={product.image}
							alt=""
							className="size-12 object-contain mix-blend-multiply"
						/>
					)}
					<a
						href={product.link}
						className="font-semibold hover:underline"
					>
						{product.name}
					</a>
				</div>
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
