import List from './components/List';
import { Link, Route, Routes } from 'react-router';
import Browse from '@/pages/Browse.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import KitProvider from '@/components/KitProvider.tsx';
import UserStatus from '@/components/UserStatus.tsx';

const queryClient = new QueryClient();

function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<KitProvider>
				<div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6">
					<h1 className="text-3xl font-bold">
						<Link to="/">Backpicker</Link>
					</h1>
					<UserStatus />
					<Routes>
						<Route path="/" element={<List />} />
						<Route path="/products/:item" element={<Browse />} />
					</Routes>
				</div>
			</KitProvider>
		</QueryClientProvider>
	);
}

export default App;
