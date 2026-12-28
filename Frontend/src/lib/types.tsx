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

export interface MiscItem {
	id: string;
	label: string;
	product: Product;
}

export interface Kit {
	slots: Partial<Record<string, Product>>;
	misc: MiscItem[];
}
