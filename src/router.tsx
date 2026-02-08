import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { GamePage } from './pages/GamePage.tsx';
import { LoginPage } from './pages/LoginPage.tsx';
import { SignupPage } from './pages/SignupPage.tsx';
import { LeaderboardPage } from './pages/LeaderboardPage.tsx';
import { SpectatePage } from './pages/SpectatePage.tsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'play', element: <GamePage /> },
      { path: 'leaderboard', element: <LeaderboardPage /> },
      { path: 'spectate', element: <SpectatePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
    ],
  },
]);
