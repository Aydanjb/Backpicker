import type { Credentials, CurrentUser } from '@/lib/types.tsx';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const currentUserQueryKey = ['auth', 'me'] as const;

async function getCurrentUser(): Promise<CurrentUser | null> {
	const response = await fetch(`/api/auth/me`);
	if (response.status === 401) return null;
	if (!response.ok)
		throw new Error(`Could not get current user: ${response.status}`);

	return response.json();
}

export function useCurrentUser() {
	return useQuery({
		queryKey: currentUserQueryKey,
		queryFn: getCurrentUser,
		staleTime: Infinity,
	});
}

async function login(payload: Credentials): Promise<void> {
	const response = await fetch(`/api/auth/login?useCookies=true`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(payload),
	});
	if (!response.ok) throw new Error(`Login failed: ${response.status}`);
}

export function useLogin() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: login,
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: currentUserQueryKey }),
	});
}

async function register(payload: Credentials): Promise<void> {
	const response = await fetch(`/api/auth/register`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(payload),
	});
	if (!response.ok) {
		const problem = await response.json().catch(() => null);
		const messages = problem?.errors
			? Object.values(problem.errors).flat()
			: [];
		throw new Error(
			messages.join(' ') || `Register failed: ${response.status}`
		);
	}
}

export function useRegister() {
	return useMutation({ mutationFn: register });
}

async function logout(): Promise<void> {
	const response = await fetch(`/api/auth/logout`, {
		method: 'POST',
	});
	if (!response.ok) throw new Error(`Logout failed: ${response.status}`);
}

export function useLogout() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: logout,
		onSuccess: () => {
			queryClient.setQueryData<CurrentUser | null>(
				currentUserQueryKey,
				null
			);
		},
	});
}
