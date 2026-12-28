import type { Kit, MiscItem, Product, Slot } from '@/lib/types.tsx';
import { lightestGrams } from '@/lib/utils.ts';

export const SLOTS: Slot[] = [
	{ id: 1, label: 'Backpack' },
	{ id: 2, label: 'Shelter' },
	{ id: 3, label: 'Sleeping Bag' },
	{ id: 4, label: 'Sleeping Pad' },
	{ id: 5, label: 'Pillow' },
];

export const MISC = 'misc';

export const emptyKit: Kit = { slots: {}, misc: [] };

export type KitAction =
	| { type: 'selectSlot'; slot: string; product: Product }
	| { type: 'clearSlot'; slot: string }
	| { type: 'addMisc'; item: MiscItem }
	| { type: 'renameMisc'; id: string; label: string }
	| { type: 'removeMisc'; id: string };

export function kitReducer(kit: Kit, action: KitAction): Kit {
	switch (action.type) {
		case 'selectSlot':
			return {
				...kit,
				slots: { ...kit.slots, [action.slot]: action.product },
			};
		case 'clearSlot': {
			const slots = { ...kit.slots };
			delete slots[action.slot];
			return { ...kit, slots };
		}
		case 'addMisc':
			return { ...kit, misc: [...kit.misc, action.item] };
		case 'renameMisc':
			return {
				...kit,
				misc: kit.misc.map((item) =>
					item.id === action.id
						? { ...item, label: action.label }
						: item
				),
			};
		case 'removeMisc':
			return {
				...kit,
				misc: kit.misc.filter((item) => item.id !== action.id),
			};
	}
}

// The id is generated here, not in the reducer, so the reducer stays pure.
export function addMiscItem(product: Product): KitAction {
	return {
		type: 'addMisc',
		item: { id: crypto.randomUUID(), label: product.name, product },
	};
}

export function kitTotals(kit: Kit) {
	const products = [
		...Object.values(kit.slots).filter((p): p is Product => !!p),
		...kit.misc.map((item) => item.product),
	];

	return products.reduce(
		(acc, p) => ({
			priceCents: acc.priceCents + p.priceCents,
			grams: acc.grams + (lightestGrams(p.weights) ?? 0),
		}),
		{ priceCents: 0, grams: 0 }
	);
}

const STORAGE_KEY = 'backpicker.kit';

export function loadKit(fallback: Kit): Kit {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (!stored) return fallback;

		const kit = JSON.parse(stored) as Partial<Kit>;
		return kit.slots && Array.isArray(kit.misc) ? (kit as Kit) : fallback;
	} catch {
		return fallback;
	}
}

export function saveKit(kit: Kit) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(kit));
	} catch {
		// Storage can be full or disabled; the kit still works for this session.
	}
}
