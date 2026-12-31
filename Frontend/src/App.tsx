import List from './components/List';
import { Link, Route, Routes } from 'react-router';
import Browse from '@/pages/Browse.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import KitProvider from '@/components/KitProvider.tsx';
import UserStatus from '@/components/UserStatus.tsx';
import Login from '@/pages/Login.tsx';

const queryClient = new QueryClient();

function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<KitProvider>
				<div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6">
					<header className="flex items-center justify-between">
						<h1 className="text-3xl font-bold">
							<Link to="/">Backpicker</Link>
						</h1>
						<UserStatus />
					</header>
					<Routes>
						<Route path="/" element={<List />} />
						<Route path="/products/:item" element={<Browse />} />
						<Route path="/login" element={<Login />} />
					</Routes>
				</div>
			</KitProvider>
		</QueryClientProvider>
	);
}

export default App;
