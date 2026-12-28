import { useState } from 'react';
import { IconPhoto } from '@tabler/icons-react';
import type { Product } from '@/lib/types.tsx';

interface Props {
	product: Product;
}

function ProductSummary({ product }: Props) {
	return (
		<div className="flex min-w-0 items-center gap-3">
			<ProductImage src={product.image} />
			<div className="flex min-w-0 flex-col">
				<span className="truncate text-xs text-muted-foreground">
					{product.brand}
				</span>
				<a
					href={product.link}
					target="_blank"
					rel="noreferrer"
					title={product.name}
					className="line-clamp-2 font-medium whitespace-normal hover:underline"
				>
					{product.name}
				</a>
			</div>
		</div>
	);
}

function ProductImage({ src }: { src: string | null }) {
	const [failed, setFailed] = useState(false);

	return (
		<div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted/40">
			{src && !failed ? (
				<img
					src={src}
					alt=""
					loading="lazy"
					onError={() => setFailed(true)}
					className="size-full object-contain mix-blend-multiply"
				/>
			) : (
				<IconPhoto className="size-5 text-muted-foreground" />
			)}
		</div>
	);
}

export default ProductSummary;
