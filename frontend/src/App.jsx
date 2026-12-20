import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { Root } from './components/Root';

const queryClient = new QueryClient();

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <Root />
        </QueryClientProvider>
    );
}
