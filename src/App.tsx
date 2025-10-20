import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { store } from './shared/application/store';
import { queryClient } from './shared/application/queryClient';
import AppRouter from './shared/presentation/AppRouter';
import ThemeProvider from './shared/presentation/components/ThemeProvider';


function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ThemeProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
              <AppRouter />
            </div>
          </ThemeProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;