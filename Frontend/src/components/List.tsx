import type { JSX } from 'react';
import {
	Table,
	TableBody,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import EmptyRow from '@/components/EmptyRow.tsx';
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
		<Table className={`min-w-4xl table-fixed ${className ?? ''}`}>
			<TableHeader>
				<TableRow>
					<TableHead className="w-44">Item</TableHead>
					<TableHead>Selection</TableHead>
					<TableHead className="w-52">Weight</TableHead>
					<TableHead className="w-28">Price</TableHead>
					<TableHead className="w-28">Where</TableHead>
					<TableHead className="w-36">
						<span className="sr-only">Actions</span>
					</TableHead>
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
				<EmptyRow
					label={
						<span className="font-medium text-muted-foreground">
							Misc
						</span>
					}
					to={`/products/${MISC}`}
					action="Add a misc item"
				/>
			</TableBody>
			<TableFooter>
				<TableRow className="text-base font-semibold">
					<TableCell colSpan={2}>Total</TableCell>
					<TableCell className="tabular-nums">
						{formatWeight(totals.grams)}
					</TableCell>
					<TableCell className="tabular-nums">
						{formatPrice(totals.priceCents)}
					</TableCell>
					<TableCell colSpan={2} />
				</TableRow>
			</TableFooter>
		</Table>
	);
}

export default List;
