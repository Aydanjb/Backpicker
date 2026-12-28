import { type JSX, useState } from 'react';
import {
	Table,
	TableBody,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import ListRow from './ListRow';
import type { Kit, Product, Slot } from '@/lib/types.tsx';
import { formatPrice, formatWeight, lightestGrams } from '@/lib/utils.ts';

type Props = {
	className?: string;
};

function List({ className }: Props): JSX.Element {
	const [kit, _setKit] = useState<Kit>({
		Backpack: {
			id: 0,
			name: "Osprey Stratos 24 Pack - Men's",
			brand: 'Osprey',
			priceCents: 14999,
			link: 'https://www.rei.com/product/C03941/osprey-stratos-24-pack-mens',
			image: 'https://www.rei.com/media/3c00cd80-0f87-400f-9fc0-0bc7d78d033b',
			retailer: 'rei',
			rating: null,
			reviewCount: 0,
			weights: [{ size: '', grams: 1338 }],
		},
	});

	const slots: Slot[] = [
		{ id: 1, label: 'Backpack' },
		{ id: 2, label: 'Shelter' },
		{ id: 3, label: 'Sleeping Bag' },
		{ id: 4, label: 'Sleeping Pad' },
		{ id: 5, label: 'Pillow' },
	];

	const products = Object.values(kit).filter((p): p is Product => !!p);
	const totals = products.reduce(
		(acc, p) => ({
			priceCents: acc.priceCents + p.priceCents,
			grams: acc.grams + (lightestGrams(p.weights) ?? 0),
		}),
		{ priceCents: 0, grams: 0 }
	);

	return (
		<Table className={className}>
			<TableHeader>
				<TableRow>
					<TableHead>Item</TableHead>
					<TableHead>Selection</TableHead>
					<TableHead>Weight</TableHead>
					<TableHead>Price</TableHead>
					<TableHead>Where</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{slots.map((slot) => (
					<ListRow
						key={slot.id}
						slot={slot}
						product={kit[slot.label]}
						onSelect={() => 'a'}
						onRemove={() => 'b'}
					/>
				))}
			</TableBody>
			<TableFooter>
				<TableRow className="text-xl font-bold">
					<TableCell colSpan={2}>Total</TableCell>
					<TableCell>{formatWeight(totals.grams)}</TableCell>
					<TableCell>{formatPrice(totals.priceCents)}</TableCell>
					<TableCell />
				</TableRow>
			</TableFooter>
		</Table>
	);
}

export default List;
