import { createContext, useContext, type Dispatch } from 'react';
import type { Kit } from '@/lib/types.tsx';
import type { KitAction } from '@/lib/kit.ts';

interface KitContextValue {
	kit: Kit;
	dispatch: Dispatch<KitAction>;
}

export const KitContext = createContext<KitContextValue | null>(null);

export function useKit(): KitContextValue {
	const value = useContext(KitContext);
	if (!value) throw new Error('useKit must be used inside a KitProvider');
	return value;
}
