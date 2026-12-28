import { type ReactNode, useEffect, useMemo, useReducer } from 'react';
import { emptyKit, kitReducer, loadKit, saveKit } from '@/lib/kit.ts';
import { KitContext } from '@/lib/kitContext.ts';

function KitProvider({ children }: { children: ReactNode }) {
	const [kit, dispatch] = useReducer(kitReducer, emptyKit, loadKit);

	useEffect(() => saveKit(kit), [kit]);

	const value = useMemo(() => ({ kit, dispatch }), [kit]);

	return <KitContext value={value}>{children}</KitContext>;
}

export default KitProvider;
