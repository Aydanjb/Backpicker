export interface Weight {
	size: string;
	grams: number;
}

export interface Product {
	id: number;
	name: string;
	brand: string;
	priceCents: number;
	link: string;
	image: string | null;
	retailer: string;
	rating: number | null;
	reviewCount: number;
	weights: Weight[];
}

export interface Slot {
	id: number;
	label: string;
}

export interface KitEntry {
	product: Product;
	size?: string;
}

export interface MiscItem extends KitEntry {
	id: string;
	label: string;
}

export interface Kit {
	slots: Partial<Record<string, KitEntry>>;
	misc: MiscItem[];
}

export interface Credentials {
	email: string;
	password: string;
}

export interface CurrentUser {
	email: string;
}
