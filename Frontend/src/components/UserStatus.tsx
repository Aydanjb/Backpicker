import { useCurrentUser } from '@/lib/auth.ts';

export default function UserStatus() {
	const { data: user } = useCurrentUser();

	return user ? user.email : 'Not logged in';
}
