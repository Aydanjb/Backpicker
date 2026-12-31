import { Link } from 'react-router';
import { Button } from '@/components/ui/button.tsx';
import { useCurrentUser, useLogout } from '@/lib/auth.ts';

export default function UserStatus() {
	const { data: user, isPending } = useCurrentUser();
	const logout = useLogout();

	if (isPending) return null;

	if (!user)
		return (
			<Button
				variant="outline"
				nativeButton={false}
				render={<Link to="/login" />}
			>
				Log in
			</Button>
		);

	return (
		<div className="flex items-center gap-3">
			<span className="text-sm text-muted-foreground">{user.email}</span>
			<Button
				variant="outline"
				disabled={logout.isPending}
				onClick={() => logout.mutate()}
			>
				Log out
			</Button>
		</div>
	);
}
