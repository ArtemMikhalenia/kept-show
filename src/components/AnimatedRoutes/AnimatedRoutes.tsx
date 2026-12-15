import {
  type JSX,
  // Suspense, lazy
  Suspense,
} from 'react';
import {
  Outlet,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from 'react-router';

import { AnimatePresence } from 'motion/react';

import { barData } from '../../data/barData.tsx';

import PageLayout from '../../layouts/PageLayout';
import BarPage from '../../pages/BarPage/BarPage';
import BirthdayPage from '../../pages/BirthdayPage/BirthdayPage.tsx';
import LunchPage from '../../pages/LunchPage/LunchPage.tsx';
import ResultsPage from '../../pages/ResultsPage/ResultsPage.tsx';
import StartPage from '../../pages/StartPage/StartPage';
import TeleportPage from '../../pages/TeleportPage/TeleportPage';
import BarGame from '../BarGame/BarGame';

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
          path="game"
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
        <Route path="results" element={<ResultsPage title="Поиск главного бармена" />} />
      </Route>
      <Route path="/bar1" element={<BarPage />} />
      <Route path="/lunch" element={<PageLayout />}>
        <Route index element={<LunchPage />} />
      </Route>
      <Route path="/birthday" element={<PageLayout />}>
        <Route index element={<BirthdayPage />} />
      </Route>
    </Route>,
  ),
);

const AnimatedRoutes = (): JSX.Element => {
  return <RouterProvider router={router} />;
};

export default AnimatedRoutes;
