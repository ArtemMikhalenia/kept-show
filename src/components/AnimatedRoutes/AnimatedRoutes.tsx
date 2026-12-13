import {
  Suspense,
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
import BarPage from '../../pages/BarPage/BarPage';
import { AnimatePresence } from 'motion/react';
import PageLayout from '../../layouts/PageLayout';
import BarGame from '../BarGame/BarGame';

import { barData } from '../../data/barData.tsx';

const AnimatedOutlet = (): JSX.Element => {
  return (
    <AnimatePresence mode="wait">
      <Outlet />
    </AnimatePresence>
  );
};

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<AnimatedOutlet />}>
      <Route path="/" element={<StartPage />} />
      <Route path="/teleport" element={<TeleportPage />} />
      <Route path="/bar" element={<PageLayout />}>
        <Route index element={<BarPage />} />
        <Route
          path={'game'}
          loader={() => barData}
          element={
            <Suspense
            // fallback={
            //   // <TailSpin />
            // }
            >
              <BarGame />
            </Suspense>
          }
        />
        {/* <Route path="results" element={<ResultsPage title="Поиск главного целителя" />} /> */}
      </Route>
      <Route path="/bar1" element={<BarPage />}></Route>
    </Route>,
  ),
);

const AnimatedRoutes = (): JSX.Element => {
  return <RouterProvider router={router} />;
};

export default AnimatedRoutes;
