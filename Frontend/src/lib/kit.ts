import type {
	Kit,
	KitEntry,
	MiscItem,
	Product,
	Slot,
	Weight,
} from '@/lib/types.tsx';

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
	| { type: 'chooseSlotSize'; slot: string; size: string }
	| { type: 'addMisc'; item: MiscItem }
	| { type: 'renameMisc'; id: string; label: string }
	| { type: 'chooseMiscSize'; id: string; size: string }
	| { type: 'removeMisc'; id: string };

export function kitReducer(kit: Kit, action: KitAction): Kit {
	switch (action.type) {
		case 'selectSlot':
			return {
				...kit,
				slots: {
					...kit.slots,
					[action.slot]: newEntry(action.product),
				},
			};
		case 'clearSlot': {
			const slots = { ...kit.slots };
			delete slots[action.slot];
			return { ...kit, slots };
		}
		case 'chooseSlotSize': {
			const entry = kit.slots[action.slot];
			if (!entry) return kit;
			return {
				...kit,
				slots: {
					...kit.slots,
					[action.slot]: { ...entry, size: action.size },
				},
			};
		}
		case 'addMisc':
			return { ...kit, misc: [...kit.misc, action.item] };
		case 'renameMisc':
			return updateMisc(kit, action.id, { label: action.label });
		case 'chooseMiscSize':
			return updateMisc(kit, action.id, { size: action.size });
		case 'removeMisc':
			return {
				...kit,
				misc: kit.misc.filter((item) => item.id !== action.id),
			};
	}
}

function updateMisc(kit: Kit, id: string, changes: Partial<MiscItem>): Kit {
	return {
		...kit,
		misc: kit.misc.map((item) =>
			item.id === id ? { ...item, ...changes } : item
		),
	};
}

function newEntry(product: Product): KitEntry {
	return { product, size: lightestWeight(product.weights)?.size };
}

// The id is generated here, not in the reducer, so the reducer stays pure.
export function addMiscItem(product: Product): KitAction {
	return {
		type: 'addMisc',
		item: {
			...newEntry(product),
			id: crypto.randomUUID(),
			label: product.name,
		},
	};
}

function lightestWeight(weights: Weight[]): Weight | undefined {
	return weights.reduce<Weight | undefined>(
		(lightest, w) => (!lightest || w.grams < lightest.grams ? w : lightest),
		undefined
	);
}

export function selectedWeight(entry: KitEntry): Weight | undefined {
	const { weights } = entry.product;
	return (
		weights.find((w) => w.size === entry.size) ?? lightestWeight(weights)
	);
}

export function kitTotals(kit: Kit) {
	const entries = [
		...Object.values(kit.slots).filter((e): e is KitEntry => !!e),
		...kit.misc,
	];

	return entries.reduce(
		(acc, entry) => ({
			priceCents: acc.priceCents + entry.product.priceCents,
			grams: acc.grams + (selectedWeight(entry)?.grams ?? 0),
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
		if (!kit.slots || !Array.isArray(kit.misc)) return fallback;

		return { slots: upgradeSlots(kit.slots), misc: kit.misc };
	} catch {
		return fallback;
	}
}

// Kits saved before sizes existed stored the product directly in each slot.
function upgradeSlots(slots: Kit['slots']): Kit['slots'] {
	return Object.fromEntries(
		Object.entries(slots).map(([slot, value]) => [
			slot,
			value && !('product' in value)
				? newEntry(value as unknown as Product)
				: value,
		])
	);
}

export function saveKit(kit: Kit) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(kit));
	} catch {
		// Storage can be full or disabled; the kit still works for this session.
	}
}
