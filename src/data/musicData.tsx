import factCardImg1 from '../assets/images/music-game/fact-check/card-img-1.png';
import factCardImg2 from '../assets/images/music-game/fact-check/card-img-2.png';
import factEyesImg from '../assets/images/music-game/fact-check/img-eyes.png';
import factWaveImg from '../assets/images/music-game/fact-check/img-wave.png';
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
import factCheckTrack1 from '../assets/sounds/music-game/fact-check/1_Abba - Happy New Year_cut.mp3';
import factCheckTrack2 from '../assets/sounds/music-game/fact-check/2_Metallica - Nothing Else Matters_cut.mp3';
import factCheckTrack3 from '../assets/sounds/music-game/fact-check/3_Nirvana - Smells Like Teen Spirit_cut.mp3';
import factCheckTrack4 from '../assets/sounds/music-game/fact-check/4_Pink Floyd - Another Brick In The Wall (Full Version)_cut.mp3';
import factCheckTrack5 from '../assets/sounds/music-game/fact-check/5_The_Beatles_-_A_Hard_Days_Night_48032702_cut.mp3';
import factCheckTrack6 from '../assets/sounds/music-game/fact-check/6_Rihanna_-_Umbrella_47997800_cut.mp3';
import factCheckTrack7 from '../assets/sounds/music-game/fact-check/7_Christmas_Songs_-_Jingle_Bells_77165979_cut.mp3';
import factCheckTrack8 from '../assets/sounds/music-game/fact-check/8_Rick Astley - Never Gonna Give You Up_cut.mp3';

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

export interface MusicSlideData2 {
  id: string;
  cardContentImg?: string;
  slideContentImg?: string;
  cardTrack: string;
  slideText: string;
  artist: string;
  track: string;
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

export const musicData2: MusicSlideData2[] = [
  {
    id: 'slide-1',
    cardContentImg: factCardImg1,
    slideContentImg: factEyesImg,
    artist: 'ABBA',
    track: 'HAPPY NEW YEAR',
    cardTrack: factCheckTrack1,
    slideText:
      'Первоначальным названием композиции было: “Папа, не наклюкайся на Рождество” (“Daddy Don’t get Drunk on Christmas Day”)',
  },
  {
    id: 'slide-2',
    cardContentImg: factCardImg2,
    slideContentImg: factWaveImg,
    artist: 'METALLICA',
    track: 'NOTHING ELSE MATTERS',
    cardTrack: factCheckTrack2,
    slideText:
      'Вступление песни начинается перебором открытых первой, второй, третьей и шестой струн. Гитарист разговаривал по телефону, когда начал сочинять песню, из-за чего у него была свободна только одна рука',
  },
  {
    id: 'slide-3',
    cardContentImg: factCardImg1,
    slideContentImg: factEyesImg,
    artist: 'NIRVANA',
    track: 'SMELLS LIKE TEEN SPIRIT',
    cardTrack: factCheckTrack3,
    slideText:
      'Мировая популярность Песни,  дала импульс продажам того самого дезодоранта. Фирма-производитель подхватила волну и стала раскручивать его с прозрачными отсылками к песне. Уже через год дезодорант стал самым продаваемым продукт в своей нише, а компанию «Меннен» за круглую сумму купила корпорация Colgate-Palmolive. До сих пор в линейке Lady Speed Stick есть этот подростковый дезодорант',
  },
  {
    id: 'slide-4',
    cardContentImg: factCardImg2,
    slideContentImg: factWaveImg,
    artist: 'PINK FLOYD',
    track: 'ANOTHER BRICK IN THE WALL',
    cardTrack: factCheckTrack4,
    slideText:
      'Слова припева не соответствуют правилам английской грамматики: в них есть ошибка «двойное отрицание» (предложение может содержать только одну отрицательную частицу). Двойное отрицание иногда используют для обострения смысла, но оно по-прежнему остаётся ошибкой. (Может быть, это умышленный намёк на качество образования: в альбоме Группа активно обвиняет школу в том, что она делает из детей послушных животных, а не учит.)',
  },
  {
    id: 'slide-5',
    cardContentImg: factCardImg1,
    slideContentImg: factEyesImg,
    artist: 'THE BEATLES',
    track: 'A HARD DAY’S NIGHT',
    cardTrack: factCheckTrack5,
    slideText:
      'Помните странный первый аккорд песни – такой, будто на гитаре лопнули все струны разом? Его годами не мог точно воспроизвести ни один гитарист. Лишь десятилетия спустя преподаватель информатики разгадал эту тайну с помощью метода преобразования Фурье. Странно, что Джейсон долго возился со спектрографом вместо того, чтобы спросить у живого-здорового Музыканта и одного из основателей группы.',
  },
  {
    id: 'slide-6',
    cardContentImg: factCardImg2,
    slideContentImg: factWaveImg,
    artist: 'RIHANNA',
    track: 'UMBRELLA',
    cardTrack: factCheckTrack6,
    slideText:
      'Летом 2007 года Песня возглавила чарты многих стран. В Великобритании её нахождение на вершине совпало по времени с одним из самых разрушительных наводнений в истории. В Румынии лидерство песни сопровождалось аномальными бурями и ливнями, в Новой Зеландии — торнадо и, опять же, наводнениями, причём спад популярности в этих странах соответствовал успокоению погоды.',
  },
  {
    id: 'slide-7',
    cardContentImg: factCardImg1,
    slideContentImg: factEyesImg,
    artist: 'JAMES LORD PIERPONT',
    track: 'JINGLE BELLS',
    cardTrack: factCheckTrack7,
    slideText:
      'Данной песне уже более 150 лет и она считается настоящим гимном католического Рождества, хотя изначально должна была стать символом американского праздника Дня благодарения. Песня попала в Книгу рекордов Гиннесса как первая песня, прозвучавшая прямиком из космоса. Это случилось в 1965 году, когда космонавты Ширра и Стаффорд исполнили песню на губной гармошки и колокольчиках, передавая сигнал из космоса по радиосвязи.',
  },
  {
    id: 'slide-8',
    cardContentImg: factCardImg2,
    slideContentImg: factWaveImg,
    artist: 'RICK ASTLEY',
    track: 'NEVER GONNA GIVE YOU UP',
    cardTrack: factCheckTrack8,
    slideText:
      'Глагол, который произошел из-за этой песни означает разыграть кого-то, подменив что-то ожидаемое (ссылку, видео, новость) на музыкальный клип Этого Исполнителя с Этой Песней. Проще говоря, вы отправляете человеку что-то под видом другого, и когда он это открывает или переходит — вместо обещанного сюрприза звучит и начинается этот самый клип.',
  },
];
