import { TableCell, TableRow } from '@/components/ui/table';
import type { Slot } from '@/lib/types';
import { Button } from './ui/button';
import { IconPlus } from '@tabler/icons-react';
import { Link } from 'react-router';

interface Props {
	slot: Slot;
}

function EmptyRow({ slot }: Props) {
	return (
		<TableRow>
			<TableCell className="capitalize underline">
				<Link to={`/products/${slot.label}`}>{slot.label}</Link>
			</TableCell>
			<TableCell>
				<Button render={<Link to={`/products/${slot.label}`} />}>
					<IconPlus stroke={3} data-icon="inline-start" /> Add a{' '}
					{slot.label}
				</Button>
			</TableCell>
		</TableRow>
	);
}

export default EmptyRow;
