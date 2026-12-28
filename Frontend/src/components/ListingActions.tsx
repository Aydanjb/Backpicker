import { IconExternalLink, IconTrash } from '@tabler/icons-react';
import { Button } from '@/components/ui/button.tsx';
import type { Product } from '@/lib/types.tsx';

interface Props {
	product: Product;
	onRemove: () => void;
}

function ListingActions({ product, onRemove }: Props) {
	return (
		<div className="flex items-center justify-end gap-2">
			<Button
				variant="outline"
				size="sm"
				nativeButton={false}
				render={
					<a href={product.link} target="_blank" rel="noreferrer" />
				}
			>
				Buy
				<IconExternalLink data-icon="inline-end" />
			</Button>
			<Button
				variant="ghost"
				size="icon-sm"
				onClick={onRemove}
				aria-label="Remove"
				title="Remove"
			>
				<IconTrash className="text-destructive" />
			</Button>
		</div>
	);
}

export default ListingActions;
