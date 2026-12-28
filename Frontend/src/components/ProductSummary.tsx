import type { Product } from '@/lib/types.tsx';

interface Props {
	product: Product;
}

function ProductSummary({ product }: Props) {
	return (
		<div className="flex flex-row items-center gap-3">
			{product.image && (
				<img
					src={product.image}
					alt=""
					className="size-12 object-contain mix-blend-multiply"
				/>
			)}
			<div className="flex flex-col">
				<span className="text-sm text-muted-foreground">
					{product.brand}
				</span>
				<a
					href={product.link}
					className="font-semibold hover:underline"
				>
					{product.name}
				</a>
			</div>
		</div>
	);
}

export default ProductSummary;
