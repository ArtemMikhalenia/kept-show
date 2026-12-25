import tabBtn1Img from '../assets/images/music-game/music-timeline/tab-btn-1.png';
import tabBtn2Img from '../assets/images/music-game/music-timeline/tab-btn-2.png';
import tabBtn3Img from '../assets/images/music-game/music-timeline/tab-btn-3.png';
import tabBtn4Img from '../assets/images/music-game/music-timeline/tab-btn-4.png';
import tabBtn5Img from '../assets/images/music-game/music-timeline/tab-btn-5.png';
import tab1Img from '../assets/images/music-game/music-timeline/tab-content-1.png';
import tab2Img from '../assets/images/music-game/music-timeline/tab-content-2.png';
import tab3Img from '../assets/images/music-game/music-timeline/tab-content-3.png';
import track1_1 from '../assets/sounds/music-game/1_1975_Queen - Bohemian Rhapsody_cut.mp3';
import track1_2 from '../assets/sounds/music-game/2_2001_Rammstein - Sonne_cut.mp3';
import track1_3 from '../assets/sounds/music-game/3_1997_Мумий Тролль - Владивосток 2000_cut.mp3';
import track1_4 from '../assets/sounds/music-game/4_2022_ANNA ASTI - По Барам_cut.mp3';
import track1_5 from '../assets/sounds/music-game/5_1982_Michael Jackson - Billie Jean_cut.mp3';
import track2_1 from '../assets/sounds/music-game/6_2006_Дима Билан - Невозможное Возможно_cut.mp3';
import track2_2 from '../assets/sounds/music-game/7_1994_Любэ - Конь_cut.mp3';
import track2_3 from '../assets/sounds/music-game/8_2000_Би-2 - Полковнику Никто Не Пишет_cut.mp3';
import track2_4 from '../assets/sounds/music-game/9_2009_Король и Шут - Танец злобного гения_cut.mp3';
import track2_5 from '../assets/sounds/music-game/10_1999_Sting - Desert Rose_cut.mp3';
import track3_1 from '../assets/sounds/music-game/11_2023_Miley Cyrus - Flowers_cut.mp3';
import track3_2 from '../assets/sounds/music-game/12_1892_YUrijj_ajjer_Orkestr_Bolshogo_teatra_Pjotr_Ilich_CHajjkovskijj_-_Tanec_fei_Drazhe_(musmore.org)_cut.mp3';
import track3_3 from '../assets/sounds/music-game/13_2021_Ed_Sheeran_Elton_John_-_Merry_Christmas_(musmore.org)_cut.mp3';
import track3_4 from '../assets/sounds/music-game/14_1994_Mariah Carey - All I Want for Christmas Is You_cut.mp3';
import track3_5 from '../assets/sounds/music-game/15_1984_Wham! - Last Christmas_cut.mp3';

export interface MusicTab1 {
  id: string;
  buttonTitle: string;
  artist: string;
  track: string;
  audio: string;
  tabBtnImg: string;
}

export interface MusicSlideData1 {
  id: string;
  tabContentImg?: string;
  tabs: MusicTab1[];
}

export const musicData1: MusicSlideData1[] = [
  {
    id: 'slide-1',
    tabContentImg: tab1Img,
    tabs: [
      {
        id: 'tab1',
        buttonTitle: 'Трек 1',
        artist: 'Queen',
        track: 'Bohemian Rhapsody (1975)',
        audio: track1_1,
        tabBtnImg: tabBtn1Img,
      },
      {
        id: 'tab2',
        buttonTitle: 'Трек 2',
        artist: 'Rammstein',
        track: 'Sonne (2001)',
        audio: track1_2,
        tabBtnImg: tabBtn2Img,
      },
      {
        id: 'tab3',
        buttonTitle: 'Трек 3',
        artist: 'Мумий Тролль',
        track: 'Владивосток 2000 (1997)',
        audio: track1_3,
        tabBtnImg: tabBtn3Img,
      },
      {
        id: 'tab4',
        buttonTitle: 'Трек 4',
        artist: 'ANNA ASTI',
        track: 'По Барам (2022)',
        audio: track1_4,
        tabBtnImg: tabBtn4Img,
      },
      {
        id: 'tab5',
        buttonTitle: 'Трек 5',
        artist: 'Michael Jackson',
        track: 'Billie Jean (1982)',
        audio: track1_5,
        tabBtnImg: tabBtn5Img,
      },
    ],
  },
  {
    id: 'slide-2',
    tabContentImg: tab2Img,
    tabs: [
      {
        id: 'tab1',
        buttonTitle: 'Трек 1',
        artist: 'Дима Билан',
        track: 'Невозможное Возможно (2006)',
        audio: track2_1,
        tabBtnImg: tabBtn1Img,
      },
      {
        id: 'tab2',
        buttonTitle: 'Трек 2',
        artist: 'Любэ',
        track: 'Конь (1994)',
        audio: track2_2,
        tabBtnImg: tabBtn2Img,
      },
      {
        id: 'tab3',
        buttonTitle: 'Трек 3',
        artist: 'Би-2',
        track: 'Полковнику Никто Не Пишет (2000)',
        audio: track2_3,
        tabBtnImg: tabBtn3Img,
      },
      {
        id: 'tab4',
        buttonTitle: 'Трек 4',
        artist: 'Король и Шут',
        track: 'Танец злобного гения (2009)',
        audio: track2_4,
        tabBtnImg: tabBtn4Img,
      },
      {
        id: 'tab5',
        buttonTitle: 'Трек 5',
        artist: 'Sting',
        track: 'Desert Rose (1999)',
        audio: track2_5,
        tabBtnImg: tabBtn5Img,
      },
    ],
  },
  {
    id: 'slide-3',
    tabContentImg: tab3Img,
    tabs: [
      {
        id: 'tab1',
        buttonTitle: 'Трек 1',
        artist: 'Miley Cyrus',
        track: 'Flowers (2023)',
        audio: track3_1,
        tabBtnImg: tabBtn1Img,
      },
      {
        id: 'tab2',
        buttonTitle: 'Трек 2',
        artist: 'Чайковский',
        track: 'Танец феи Драже (1892)',
        audio: track3_2,
        tabBtnImg: tabBtn2Img,
      },
      {
        id: 'tab3',
        buttonTitle: 'Трек 3',
        artist: 'Ed Sheeran & Elton John',
        track: 'Merry Christmas (2021)',
        audio: track3_3,
        tabBtnImg: tabBtn3Img,
      },
      {
        id: 'tab4',
        buttonTitle: 'Трек 4',
        artist: 'Mariah Carey',
        track: 'All I Want for Christmas Is You (1994)',
        audio: track3_4,
        tabBtnImg: tabBtn4Img,
      },
      {
        id: 'tab5',
        buttonTitle: 'Трек 5',
        artist: 'Wham!',
        track: 'Last Christmas (1984)',
        audio: track3_5,
        tabBtnImg: tabBtn5Img,
      },
    ],
  },
];
