import { RouterProvider } from 'react-router';
import { AuthProvider } from './context/AuthContext.tsx';
import { router } from './router.tsx';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
