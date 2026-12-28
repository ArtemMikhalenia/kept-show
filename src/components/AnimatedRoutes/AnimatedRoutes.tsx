import { type JSX, Suspense, lazy } from 'react';
import {
  Outlet,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from 'react-router';

import { AnimatePresence } from 'motion/react';

import MusicGameLayout from '../../layouts/MusicGameLayout.tsx';
import PageLayout from '../../layouts/PageLayout';
import StartPage from '../../pages/StartPage/StartPage';
import Loader from '../Loader/Loader.tsx';

const NewYearRelaxPage = lazy(() => import('../../pages/NewYearRelaxPage/NewYearRelaxPage.tsx'));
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
const NetflixPage = lazy(() => import('../../pages/NetflixPage/NetflixPage.tsx'));
const NetflixGame = lazy(() => import('../NetflixGame/NetflixGame.tsx'));
const HoroscopePage = lazy(() => import('../../pages/HoroscopePage/HoroscopePage.tsx'));
const PrevHoroscopePage = lazy(() => import('../../pages/PrevHoroscopePage/PrevHoroscopePage.tsx'));
const HoroscopeGame = lazy(() => import('../HoroscopeGame/HoroscopeGame.tsx'));
const MusicPage = lazy(() => import('../../pages/MusicPage/MusicPage.tsx'));
const MusicGameRound1 = lazy(() => import('../MusicGame/MusicGameRound1.tsx'));
const MusicGameRound2 = lazy(() => import('../MusicGame/MusicGameRound2.tsx'));
const MusicGameRound3 = lazy(() => import('../MusicGame/MusicGameRound3.tsx'));
const MusicGameRound4 = lazy(() => import('../MusicGame/MusicGameRound4.tsx'));
const MusicGameRound5 = lazy(() => import('../MusicGame/MusicGameRound5.tsx'));
const MusicGameRound5Instruction = lazy(
  () => import('../MusicGame/MusicGameRound5Instruction.tsx'),
);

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
          loader={async () => {
            const { barData } = await import('../../data/barData.tsx');
            return barData;
          }}
          hydrateFallbackElement={<Loader />}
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
          loader={async () => {
            const { aiErrorData } = await import('../../data/aiErrorData.tsx');
            return aiErrorData;
          }}
          hydrateFallbackElement={<Loader />}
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
          loader={async () => {
            const { priceCheckData } = await import('../../data/priceCheckData.tsx');
            return priceCheckData;
          }}
          hydrateFallbackElement={<Loader />}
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
          loader={async () => {
            const { shlakoblockData } = await import('../../data/shlakoblockData.tsx');
            return shlakoblockData;
          }}
          hydrateFallbackElement={<Loader />}
          element={<Suspense fallback={<Loader />}>{<ShlakoblockGame />}</Suspense>}
        />
        <Route path="results" element={<ResultsPage title="Поиск лучшего смотрителя" />} />
      </Route>
      <Route path="/meme" element={<PageLayout />}>
        <Route index element={<MemePage />} />
        <Route
          path="game"
          loader={async () => {
            const { memeData } = await import('../../data/memeData.tsx');
            return memeData;
          }}
          hydrateFallbackElement={<Loader />}
          element={<Suspense fallback={<Loader />}>{<MemeGame />}</Suspense>}
        />
        <Route path="results" element={<ResultsPage title="Поиск эксперта по мемам" />} />
      </Route>
      <Route path="/netflix" element={<PageLayout />}>
        <Route index element={<NetflixPage />} />
        <Route
          path="game"
          loader={async () => {
            const { netflixData } = await import('../../data/netflixData.tsx');
            return netflixData;
          }}
          hydrateFallbackElement={<Loader />}
          element={<Suspense fallback={<Loader />}>{<NetflixGame />}</Suspense>}
        />
        <Route path="results" element={<ResultsPage title="Поиск главного киномана" />} />
      </Route>
      <Route path="/prev-horoscope" element={<PageLayout />}>
        <Route index element={<PrevHoroscopePage />} />
      </Route>
      <Route path="/horoscope" element={<PageLayout />}>
        <Route index element={<HoroscopePage />} />
        <Route
          path="game"
          loader={async () => {
            const { horoscopeData } = await import('../../data/horoscopeData.tsx');
            return horoscopeData;
          }}
          hydrateFallbackElement={<Loader />}
          element={<Suspense fallback={<Loader />}>{<HoroscopeGame />}</Suspense>}
        />
      </Route>
      <Route path="/music" element={<PageLayout />}>
        <Route index element={<MusicPage />} />
        <Route
          id="round1"
          path="round1"
          loader={async () => {
            const { musicData1 } = await import('../../data/musicData.tsx');
            return musicData1;
          }}
          hydrateFallbackElement={<Loader />}
        >
          <Route index element={<MusicGameLayout />} />
          <Route path="game" element={<MusicGameRound1 />} />
        </Route>
        <Route
          id="round2"
          path="round2"
          loader={async () => {
            const { musicData2 } = await import('../../data/musicData.tsx');
            return musicData2;
          }}
          hydrateFallbackElement={<Loader />}
        >
          <Route index element={<MusicGameLayout />} />
          <Route path="game" element={<MusicGameRound2 />} />
        </Route>
        <Route
          id="round3"
          path="round3"
          loader={async () => {
            const { musicData3 } = await import('../../data/musicData.tsx');
            return musicData3;
          }}
          hydrateFallbackElement={<Loader />}
        >
          <Route index element={<MusicGameLayout />} />
          <Route path="game" element={<MusicGameRound3 />} />
        </Route>
        <Route
          id="round4"
          path="round4"
          loader={async () => {
            const { musicData4 } = await import('../../data/musicData.tsx');
            return musicData4;
          }}
          hydrateFallbackElement={<Loader />}
        >
          <Route index element={<MusicGameLayout />} />
          <Route path="game" element={<MusicGameRound4 />} />
        </Route>
        <Route
          id="round5"
          path="round5"
          loader={async () => {
            const { musicData5 } = await import('../../data/musicData.tsx');
            return musicData5;
          }}
          hydrateFallbackElement={<Loader />}
        >
          <Route index element={<MusicGameLayout />} />
          <Route path="instruction" element={<MusicGameRound5Instruction />} />
          <Route path="game" element={<MusicGameRound5 />} />
        </Route>
        <Route path="results" element={<ResultsPage title="Поиск главного меломана" />} />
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
      <Route path="/relax" element={<PageLayout />}>
        <Route index element={<NewYearRelaxPage />} />
      </Route>
    </Route>,
  ),
);

const AnimatedRoutes = (): JSX.Element => {
  return (
    <Suspense fallback={<Loader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default AnimatedRoutes;
