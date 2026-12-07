import {
  type JSX,
  // Suspense, lazy
} from 'react';
import {
  Outlet,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from 'react-router';
import StartPage from '../../pages/StartPage/StartPage';
import TeleportPage from '../../pages/TeleportPage/TeleportPage';
import LoadingPage from '../../pages/LoadingPage/LoadingPage';

const AnimatedOutlet = (): JSX.Element => {
  return <Outlet />;
};

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<AnimatedOutlet />}>
      <Route path="/" element={<StartPage />} />
      <Route path="/teleport" element={<TeleportPage />} />
      <Route path="/loading" element={<LoadingPage />} />
    </Route>,
  ),
);

const AnimatedRoutes = (): JSX.Element => {
  return <RouterProvider router={router} />;
};

export default AnimatedRoutes;
