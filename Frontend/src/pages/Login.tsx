import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/ui/button.tsx';
import { Input } from '@/components/ui/input.tsx';
import { Label } from '@/components/ui/label.tsx';
import { useLogin, useRegister } from '@/lib/auth.ts';

type Mode = 'login' | 'register';

export default function Login() {
	const [mode, setMode] = useState<Mode>('login');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const login = useLogin();
	const register = useRegister();
	const navigate = useNavigate();

	const isPending = login.isPending || register.isPending;
	const errorMessage = register.error
		? register.error.message
		: login.error
			? 'Invalid email or password.'
			: null;

	function switchMode() {
		setMode(mode === 'login' ? 'register' : 'login');
		login.reset();
		register.reset();
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const credentials = { email, password };
		try {
			if (mode === 'register') await register.mutateAsync(credentials);
			await login.mutateAsync(credentials);
			navigate('/');
		} catch {}
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="mx-auto flex w-full max-w-sm flex-col gap-4"
		>
			<h2 className="text-xl font-semibold">
				{mode === 'login' ? 'Log in' : 'Create an account'}
			</h2>
			<div className="flex flex-col gap-2">
				<Label htmlFor="email">Email</Label>
				<Input
					id="email"
					type="email"
					autoComplete="email"
					required
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>
			</div>
			<div className="flex flex-col gap-2">
				<Label htmlFor="password">Password</Label>
				<Input
					id="password"
					type="password"
					autoComplete={
						mode === 'login' ? 'current-password' : 'new-password'
					}
					required
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
			</div>
			{errorMessage && (
				<p role="alert" className="text-sm text-destructive">
					{errorMessage}
				</p>
			)}
			<Button type="submit" disabled={isPending}>
				{mode === 'login' ? 'Log in' : 'Register'}
			</Button>
			<Button type="button" variant="link" onClick={switchMode}>
				{mode === 'login'
					? 'Need an account? Register'
					: 'Have an account? Log in'}
			</Button>
		</form>
	);
}
