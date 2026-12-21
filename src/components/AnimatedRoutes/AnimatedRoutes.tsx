import { type JSX, Suspense, lazy } from 'react';
import {
  Outlet,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from 'react-router';

import { AnimatePresence } from 'motion/react';

import { aiErrorData } from '../../data/aiErrorData.tsx';
import { barData } from '../../data/barData.tsx';
import { memeData } from '../../data/memeData.tsx';
import { priceCheckData } from '../../data/priceCheckData.tsx';
import { shlakoblockData } from '../../data/shlakoblockData.tsx';

// import PageLayout from '../../layouts/PageLayout';
// import AIErrorPage from '../../pages/AIErrorPage/AIErrorPage.tsx';
// import BarPage from '../../pages/BarPage/BarPage';
// import BirthdayPage from '../../pages/BirthdayPage/BirthdayPage.tsx';
// import LunchPage from '../../pages/LunchPage/LunchPage.tsx';
// import MemePage from '../../pages/MemePage/MemePage.tsx';
// import PriceCheckPage from '../../pages/PriceCheckPage/PriceCheckPage.tsx';
// import ResultsPage from '../../pages/ResultsPage/ResultsPage.tsx';
// import ShlakoblockPage from '../../pages/ShlakoblockPage/ShlakoblockPage.tsx';
// import StarsPage from '../../pages/StarsPage/StarsPage.tsx';
// import StartPage from '../../pages/StartPage/StartPage';
// import TeleportPage from '../../pages/TeleportPage/TeleportPage';
// import AIErrorGame from '../AIErrorGame/AIErrorGame.tsx';
// import BarGame from '../BarGame/BarGame';
// import Loader from '../Loader/Loader.tsx';
// import MemeGame from '../MemeGame/MemeGame.tsx';
// import PriceCheckGame from '../PriceCheckGame/PriceCheckGame.tsx';
// import ShlakoblockGame from '../ShlakoblockGame/ShlakoblockGame.tsx';

import PageLayout from '../../layouts/PageLayout';
import StartPage from '../../pages/StartPage/StartPage';
import Loader from '../Loader/Loader.tsx';

const TeleportPage = lazy(() => import('../../pages/TeleportPage/TeleportPage.tsx'));
const BarPage = lazy(() => import('../../pages/BarPage/BarPage.tsx'));
const AIErrorPage = lazy(() => import('../../pages/AIErrorPage/AIErrorPage.tsx'));
const PriceCheckPage = lazy(() => import('../../pages/PriceCheckPage/PriceCheckPage.tsx'));
const ShlakoblockPage = lazy(() => import('../../pages/ShlakoblockPage/ShlakoblockPage.tsx'));
const MemePage = lazy(() => import('../../pages/MemePage/MemePage.tsx'));
const LunchPage = lazy(() => import('../../pages/LunchPage/LunchPage.tsx'));
const StarsPage = lazy(() => import('../../pages/StarsPage/StarsPage.tsx'));
const BirthdayPage = lazy(() => import('../../pages/BirthdayPage/BirthdayPage.tsx'));
const ResultsPage = lazy(() => import('../../pages/ResultsPage/ResultsPage.tsx'));
const BarGame = lazy(() => import('../BarGame/BarGame.tsx'));
const AIErrorGame = lazy(() => import('../AIErrorGame/AIErrorGame.tsx'));
const PriceCheckGame = lazy(() => import('../PriceCheckGame/PriceCheckGame.tsx'));
const ShlakoblockGame = lazy(() => import('../ShlakoblockGame/ShlakoblockGame.tsx'));
const MemeGame = lazy(() => import('../MemeGame/MemeGame.tsx'));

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
            <Suspense fallback={<Loader />}>
              <BarGame />
            </Suspense>
          }
        />
        <Route path="results" element={<ResultsPage title="Поиск главного бармена" />} />
      </Route>
      <Route path="/ai-error" element={<PageLayout />}>
        <Route index element={<AIErrorPage />} />
        <Route
          path="game"
          loader={() => aiErrorData}
          element={
            <Suspense fallback={<Loader />}>
              <AIErrorGame />
            </Suspense>
          }
        />
        <Route path="results" element={<ResultsPage title="Поиск самого внимательного" />} />
      </Route>
      <Route path="/price-check" element={<PageLayout />}>
        <Route index element={<PriceCheckPage />} />
        <Route
          path="game"
          loader={() => priceCheckData}
          element={
            <Suspense fallback={<Loader />}>
              <PriceCheckGame />
            </Suspense>
          }
        />
        <Route path="results" element={<ResultsPage title="Поиск финансового эксперта" />} />
      </Route>
      <Route path="/shlakoblock" element={<PageLayout />}>
        <Route index element={<ShlakoblockPage />} />
        <Route
          path="game"
          loader={() => shlakoblockData}
          element={<Suspense fallback={<Loader />}>{<ShlakoblockGame />}</Suspense>}
        />
        <Route path="results" element={<ResultsPage title="Поиск лучшего смотрителя" />} />
      </Route>
      <Route path="/meme" element={<PageLayout />}>
        <Route index element={<MemePage />} />
        <Route
          path="game"
          loader={() => memeData}
          element={<Suspense fallback={<Loader />}>{<MemeGame />}</Suspense>}
        />
        <Route path="results" element={<ResultsPage title="Поиск эксперта по мемам" />} />
      </Route>
      <Route path="/lunch" element={<PageLayout />}>
        <Route index element={<LunchPage />} />
      </Route>
      <Route path="/stars" element={<PageLayout />}>
        <Route index element={<StarsPage />} />
      </Route>
      <Route path="/birthday" element={<PageLayout />}>
        <Route index element={<BirthdayPage />} />
      </Route>
    </Route>,
  ),
);

const AnimatedRoutes = (): JSX.Element => (
  <Suspense fallback={<Loader />}>
    <RouterProvider router={router} />
  </Suspense>
);

export default AnimatedRoutes;
