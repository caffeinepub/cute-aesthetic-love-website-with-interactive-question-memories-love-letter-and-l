import { createRouter, RouterProvider, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import HomePage from './pages/HomePage';
import BlocksPage from './pages/BlocksPage';
import MemoriesPage from './pages/MemoriesPage';
import LoveLetterPage from './pages/LoveLetterPage';
import LoveJarGamePage from './pages/LoveJarGamePage';
import ChangeRequestsPage from './pages/ChangeRequestsPage';
import { Toaster } from 'sonner';

// Layout component
function Layout() {
  return (
    <div className="min-h-screen">
      <Outlet />
      <Toaster position="top-center" richColors />
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: Layout,
});

// Define routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const blocksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blocks',
  component: BlocksPage,
});

const memoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/memories',
  component: MemoriesPage,
});

const loveLetterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/love-letter',
  component: LoveLetterPage,
});

const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/game',
  component: LoveJarGamePage,
});

const changeRequestsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/change-requests',
  component: ChangeRequestsPage,
});

// Create route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  blocksRoute,
  memoriesRoute,
  loveLetterRoute,
  gameRoute,
  changeRequestsRoute,
]);

// Create router
const router = createRouter({ routeTree });

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
