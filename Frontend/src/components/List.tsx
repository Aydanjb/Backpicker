import type { JSX } from 'react';
import { Link } from 'react-router';
import { IconPlus } from '@tabler/icons-react';
import {
	Table,
	TableBody,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button.tsx';
import ListRow from './ListRow';
import MiscRow from '@/components/MiscRow.tsx';
import { kitTotals, MISC, SLOTS } from '@/lib/kit.ts';
import { useKit } from '@/lib/kitContext.ts';
import { formatPrice, formatWeight } from '@/lib/utils.ts';

type Props = {
	className?: string;
};

function List({ className }: Props): JSX.Element {
	const { kit, dispatch } = useKit();
	const totals = kitTotals(kit);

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
				{SLOTS.map((slot) => (
					<ListRow
						key={slot.id}
						slot={slot}
						entry={kit.slots[slot.label]}
						onSizeChange={(size) =>
							dispatch({
								type: 'chooseSlotSize',
								slot: slot.label,
								size,
							})
						}
						onRemove={() =>
							dispatch({ type: 'clearSlot', slot: slot.label })
						}
					/>
				))}
				{kit.misc.map((item) => (
					<MiscRow
						key={item.id}
						item={item}
						onRename={(label) =>
							dispatch({ type: 'renameMisc', id: item.id, label })
						}
						onSizeChange={(size) =>
							dispatch({
								type: 'chooseMiscSize',
								id: item.id,
								size,
							})
						}
						onRemove={() =>
							dispatch({ type: 'removeMisc', id: item.id })
						}
					/>
				))}
				<TableRow>
					<TableCell className="text-muted-foreground">
						Misc
					</TableCell>
					<TableCell>
						<Button
							variant="outline"
							render={<Link to={`/products/${MISC}`} />}
						>
							<IconPlus stroke={3} data-icon="inline-start" /> Add
							a misc item
						</Button>
					</TableCell>
				</TableRow>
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
