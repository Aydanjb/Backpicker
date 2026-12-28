import type { ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '@/components/ui/button.tsx';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table.tsx';
import { formatPrice, formatRating, formatWeights } from '@/lib/utils.ts';
import { useQuery } from '@tanstack/react-query';
import type { Product } from '@/lib/types.tsx';
import RetailerLogo from '@/components/RetailerLogo.tsx';

const COLUMN_COUNT = 5;

function Browse() {
	const { item = '' } = useParams();
	const navigate = useNavigate();

	const { data, isPending, isError } = useQuery({
		queryKey: ['products', item],
		queryFn: () => getProducts(item),
		enabled: item !== '',
	});

	return (
		<div className="flex flex-col gap-4">
			<div className="flex items-center justify-between">
				<h2 className="text-2xl font-bold capitalize">
					Choose a {item}
				</h2>
				<Button variant="outline" onClick={() => navigate('/')}>
					Back to kit
				</Button>
			</div>

			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Name</TableHead>
						<TableHead>Weight</TableHead>
						<TableHead>Price</TableHead>
						<TableHead>Rating</TableHead>
						<TableHead>Where</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{isPending ? (
						<MessageRow>Loading…</MessageRow>
					) : isError ? (
						<MessageRow>Couldn't load products.</MessageRow>
					) : data.length === 0 ? (
						<MessageRow>No products found.</MessageRow>
					) : (
						data.map((product) => (
							<TableRow key={product.id}>
								<TableCell>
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
								</TableCell>
								<TableCell>
									{formatWeights(product.weights)}
								</TableCell>
								<TableCell className="font-bold text-green-600">
									{formatPrice(product.priceCents)}
								</TableCell>
								<TableCell>
									{formatRating(
										product.rating,
										product.reviewCount
									)}
								</TableCell>
								<TableCell>
									<div className="flex flex-row items-center gap-6">
										<a href={product.link}>
											<RetailerLogo
												retailer={product.retailer}
											/>
										</a>
										<a href={product.link}>
											<Button className="bg-blue-600">
												Select
											</Button>
										</a>
									</div>
								</TableCell>
							</TableRow>
						))
					)}
				</TableBody>
			</Table>
		</div>
	);
}

function MessageRow({ children }: { children: ReactNode }) {
	return (
		<TableRow>
			<TableCell
				colSpan={COLUMN_COUNT}
				className="text-center text-muted-foreground"
			>
				{children}
			</TableCell>
		</TableRow>
	);
}

async function getProducts(slot: string): Promise<Product[]> {
	const response = await fetch(
		`/api/products/search?slot=${encodeURIComponent(slot)}`
	);
	if (!response.ok) throw new Error(`Search failed: ${response.status}`);
	return response.json();
}

export default Browse;
