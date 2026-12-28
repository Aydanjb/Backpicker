import { TableCell, TableRow } from '@/components/ui/table';
import { Button } from './ui/button';
import { IconPlus } from '@tabler/icons-react';
import { Link } from 'react-router';
import type { ReactNode } from 'react';

interface Props {
	label: ReactNode;
	to: string;
	action: string;
}

function EmptyRow({ label, to, action }: Props) {
	return (
		<TableRow>
			<TableCell className="whitespace-normal">{label}</TableCell>
			<TableCell colSpan={5}>
				<Button
					variant="outline"
					size="sm"
					nativeButton={false}
					render={<Link to={to} />}
				>
					<IconPlus data-icon="inline-start" />
					{action}
				</Button>
			</TableCell>
		</TableRow>
	);
}

export default EmptyRow;
