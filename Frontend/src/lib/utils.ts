import type { Weight } from '@/lib/types.tsx';

export { cn } from 'cn';

const GRAMS_PER_OUNCE = 28.349523125;

export function formatPrice(cents: number): string {
	return (cents / 100).toLocaleString('en-US', {
		style: 'currency',
		currency: 'USD',
	});
}

export function formatWeight(grams: number): string {
	const ounces = grams / GRAMS_PER_OUNCE;
	const lbs = Math.floor(ounces / 16);
	const rem = Math.round((ounces % 16) * 10) / 10;
	return lbs ? `${lbs} lb ${rem} oz` : `${rem} oz`;
}

export function lightestGrams(weights: Weight[]): number | undefined {
	return weights.length
		? Math.min(...weights.map((w) => w.grams))
		: undefined;
}

export function formatWeights(weights: Weight[]): string {
	if (!weights.length) return '—';

	const grams = weights.map((w) => w.grams);
	const min = Math.min(...grams);
	const max = Math.max(...grams);
	return min === max
		? formatWeight(min)
		: `${formatWeight(min)} – ${formatWeight(max)}`;
}

export function formatRating(rating: number | null, reviewCount: number) {
	return rating === null
		? 'No reviews'
		: `${rating.toFixed(1)} ★ (${reviewCount})`;
}
