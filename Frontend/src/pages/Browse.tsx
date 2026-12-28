import { type ReactNode, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button.tsx';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table.tsx';
import ProductSummary from '@/components/ProductSummary.tsx';
import RetailerLogo from '@/components/RetailerLogo.tsx';
import { addMiscItem, MISC } from '@/lib/kit.ts';
import { useKit } from '@/lib/kitContext.ts';
import type { Product } from '@/lib/types.tsx';
import { useDebouncedValue } from '@/lib/useDebouncedValue.ts';
import { formatPrice, formatRating, formatWeights } from '@/lib/utils.ts';

const COLUMN_COUNT = 6;

function Browse() {
	const { item = '' } = useParams();
	const navigate = useNavigate();
	const { dispatch } = useKit();
	const [search, setSearch] = useState('');
	const query = useDebouncedValue(search.trim(), 300);

	const isMisc = item.toLowerCase() === MISC;
	const slot = isMisc ? undefined : item;

	const { data, isPending, isError } = useQuery({
		queryKey: ['products', slot ?? MISC, query],
		queryFn: () => getProducts(slot, query),
		enabled: item !== '',
		placeholderData: keepPreviousData,
	});

	function select(product: Product) {
		dispatch(
			slot ? { type: 'selectSlot', slot, product } : addMiscItem(product)
		);
		navigate('/');
	}

	return (
		<div className="flex flex-col gap-4">
			<div className="flex items-center justify-between">
				<h2 className="text-2xl font-semibold">
					{isMisc ? 'Add a misc item' : `Choose a ${item}`}
				</h2>
				<Button
					variant="outline"
					size="sm"
					onClick={() => navigate('/')}
				>
					Back to kit
				</Button>
			</div>

			<input
				type="search"
				value={search}
				onChange={(e) => setSearch(e.target.value)}
				placeholder={
					isMisc
						? 'Search the whole catalog'
						: `Search ${item.toLowerCase()}s`
				}
				aria-label="Search products"
				className="h-8 w-full max-w-sm rounded-md border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
			/>

			<Table className="min-w-3xl table-fixed">
				<TableHeader>
					<TableRow>
						<TableHead>Name</TableHead>
						<TableHead className="w-52">Weight</TableHead>
						<TableHead className="w-28">Price</TableHead>
						<TableHead className="w-32">Rating</TableHead>
						<TableHead className="w-28">Where</TableHead>
						<TableHead className="w-24">
							<span className="sr-only">Actions</span>
						</TableHead>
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
								<TableCell className="whitespace-normal">
									<ProductSummary product={product} />
								</TableCell>
								<TableCell className="tabular-nums">
									{formatWeights(product.weights)}
								</TableCell>
								<TableCell className="font-semibold text-green-700 tabular-nums">
									{formatPrice(product.priceCents)}
								</TableCell>
								<TableCell className="tabular-nums">
									{formatRating(
										product.rating,
										product.reviewCount
									)}
								</TableCell>
								<TableCell>
									<RetailerLogo retailer={product.retailer} />
								</TableCell>
								<TableCell className="text-right">
									<Button
										size="sm"
										onClick={() => select(product)}
									>
										{isMisc ? 'Add' : 'Select'}
									</Button>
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

async function getProducts(
	slot: string | undefined,
	query: string
): Promise<Product[]> {
	const params = new URLSearchParams();
	if (slot) params.set('slot', slot);
	if (query) params.set('query', query);

	const response = await fetch(`/api/products/search?${params}`);
	if (!response.ok) throw new Error(`Search failed: ${response.status}`);
	return response.json();
}

export default Browse;
