import type { Language } from './nearby-copy';

type Localized = Record<Language, string>;
interface Facts {
  source: string;
  manager?: Localized | string;
  managerSource?: string;
  hours?: string | Localized;
  hoursSource?: string;
  feeSource?: string;
  free?: boolean;
  fee?: string | Localized;
}

const line = (vi: string, en: string, zh: string, ko: string) => ({vi, en, zh, ko});
const tourism = 'https://danangfantasticity.com/en/';
const tariffs = tourism + 'plan-your-da-nang-journey-2026-updated-admission-prices-for-attractions-and-tourist-sites';
const galleryAdmission = line('Trong vé Bảo tàng Chăm · 60,000 VND vé phổ thông','Included in Cham Museum admission · VND 60,000 standard','含在占婆博物馆参观票内 · 普通票 60,000 越南盾','참 박물관 입장권에 포함 · 일반권 60,000동');
const peninsula = 'https://sontra.danang.vn/index.php/';
const city = 'https://cttdt.danangportal.gov.vn/vi/';
const museum = line('Trung tâm Quản lý Di sản và Bảo tàng Đà Nẵng','Da Nang Heritage and Museum Management Centre','岘港遗产与博物馆管理中心','다낭 유산·박물관 관리센터');
const coast = line('Ban Quản lý bán đảo Sơn Trà và các bãi biển du lịch Đà Nẵng','Sơn Trà Peninsula and Da Nang Tourist Beaches Management Board','山茶半岛与岘港旅游海滩管理委员会','선짜 반도 및 다낭 관광해변 관리위원회');

export const visitFacts: Record<string, Facts> = {
  'cham-museum': {source:tariffs,hours:'07:30–17:00',fee:'60,000 VND'},
  'my-son-gallery': {source:tariffs,hours:'07:30–17:00',fee:galleryAdmission},
  'tra-kieu-gallery': {source:tariffs,hours:'07:30–17:00',fee:galleryAdmission},
  'dong-duong-gallery': {source:tariffs,hours:'07:30–17:00',fee:galleryAdmission},
  'thap-mam-gallery': {source:tariffs,hours:'07:30–17:00',fee:galleryAdmission},
  'thuy-son': {source:tariffs,hours:'07:00–17:00',fee:'40,000 VND'},
  'am-phu': {source:tariffs,hours:'07:00–17:00',fee:'20,000 VND'},
  'han-market': {hours:'06:00–19:00', hoursSource:'https://www.vietnamtourism.com/en/han-market-in-da-nang-history-floor-by-floor-guide', free:true, source:'https://danang-markets.com.vn/lien-he/',manager:line('Công ty Quản lý và Phát triển các chợ Đà Nẵng','Da Nang Markets Management and Development Company','岘港市场管理与发展公司','다낭 시장 관리·개발 회사')},
  'danang-cathedral': {source:'https://cdt.gov.vn/data/nha-tho-chinh-toa-da-nang',manager:line('Giáo xứ Chính tòa, Giáo phận Đà Nẵng','Cathedral Parish, Diocese of Da Nang','岘港教区主教座堂堂区','천주교 다낭교구 주교좌 본당')},
  'da-nang-museum': {source:'https://baotangdanang.vn/danh-cho-du-khach/thong-tin-can-biet',manager:museum,hours:'08:00–17:00',fee:'50,000 VND',feeSource:tariffs},
  'fine-arts-museum': {source:'https://baotangdanang.vn/thong-bao-gia-ve-tham-quan',manager:museum,hours:'08:00–17:00',fee:'20,000 VND',feeSource:tariffs},
  'dien-hai-citadel': {source:'https://baotangdanang.vn/gioi-thieu/chuc-nang-nhiem-vu',manager:museum},
  'phap-lam-pagoda': {
    source:city+'web/dng/w/chua-phap-lam-i',
    manager:line('Ban Trị sự Giáo hội Phật giáo Việt Nam thành phố Đà Nẵng','Da Nang board of the Vietnam Buddhist Sangha','越南佛教教会岘港市理事会','베트남 불교 승가 다낭시 이사회'),
    managerSource:'https://phatgiaodanang.vn/tin-tuc/hai-chau-ban-tri-su-to-chuc-hoi-nghi-tong-ket-hoat-dong-phat-su-nam-2025.html',
  },
  'cao-dai-temple': {
    source:'https://cttdt.danangportal.gov.vn/en/web/dng/w/hoi-thanh-truyen-giao-cao-dai-da-nang-i',
    manager:line('Hội thánh Truyền giáo Cao Đài','Cao Đài Missionary Church','高台教传教教会','까오다이 선교 교단'),
  },
  'ho-chi-minh-museum': {source:'https://baotanghochiminh.vn/bao-tang-ho-chi-minh-chi-nhanh-quan-khu-5.htm',manager:line('Bảo tàng Hồ Chí Minh, Chi nhánh Quân khu 5','Ho Chi Minh Museum, Military Region 5 Branch','胡志明博物馆第五军区分馆','호찌민 박물관 제5군구 분관')},
  'dragon-bridge': {free:true,source:tourism+'places-to-visit/dragon-bridge'},
  'han-river-bridge': {free:true,source:tourism+'cac-cay-cau/cau-quay-song-han'},
  'tran-thi-ly-bridge': {free:true,source:tourism+'cau-tran-thi-ly'},
  'thuan-phuoc-bridge': {free:true,source:tourism+'cau-thuan-phuoc'},
  'love-bridge': {free:true,source:'https://govietnam.travel/destination/tinh-yeu-da-nang-bridge/'},
  'apec-park': {free:true,source:'https://visitdanang.travel/vi/cong-vien-apec-da-nang'},
  'son-tra-night-market': {source:'https://www.dhtcdanang.com/',manager:'DHTC Đa Năng', free:true, hours:line('Thứ Hai–thứ Sáu 17:30–23:45 · cuối tuần 17:00–23:59','Mon–Fri 17:30–23:45 · weekends 17:00–23:59','周一至周五 17:30–23:45 · 周末 17:00–23:59','월~금 17:30–23:45 · 주말 17:00–23:59')},
  'east-sea-park': {free:true,source:'https://visitdanang.travel/vi/cong-vien-bien-dong',manager:coast},
  'linh-ung-son-tra': {source:peninsula+'quan-ly-va-khai-thac-du-lich-son-tra/'},
  'dong-dinh-museum': {source:'https://dongdinhmuseum.vn/gioi-thieu',hours:'07:00–17:00',fee:'35,000–50,000 VND',feeSource:tariffs,manager:line('Bảo tàng tư nhân Đồng Đình','Đồng Đình private museum','同亭私人博物馆','동딘 사립 박물관')},
  'ban-co-peak': {source:peninsula+'quan-ly-va-khai-thac-du-lich-son-tra/',manager:coast},
  'son-tra-banyan': {source:peninsula+'2019/04/14/cay-da-dai-thu-son-tra/',manager:coast},
  'nam-o-reef': {free:true,source:'https://visitdanang.travel/vi/ran-nam-o'},
  'hai-van-gate': {free:true,feeSource:tariffs,source:'https://bvhttdl.gov.vn/da-nang-thanh-lap-ban-quan-ly-khu-di-tich-va-du-lich-hai-van-quan-621528.htm',manager:line('Ban quản lý khu di tích và du lịch Hải Vân Quan','Hải Vân Gate Heritage and Tourism Management Board','海云关遗址与旅游管理委员会','하이반 관문 유적·관광 관리위원회')},
  'ba-na-hills': {source:'https://sunworld.vn/vi/banahills/cam-nang-du-lich/cam-nang-du-lich-ba-na-hills',manager:'Sun World Ba Na Hills', hours:'08:00–22:00', hoursSource:tariffs, feeSource:tariffs,
    fee:line('Người lớn ngoài Đà Nẵng 1,000,000 VND','Non-resident adult VND 1,000,000','非本地居民成人票 1,000,000 越南盾','다낭 비거주 성인 1,000,000동')},
  'than-tai-hot-springs': {
    source:'https://nuithantai.vn/gioi-thieu-nui-than-tai/',
    manager:'Công ty Cổ phần DHC Suối Đôi',
    hours:'08:30–17:30', hoursSource:tariffs, feeSource:tariffs,
    fee:line('Người lớn 490,000 VND · trẻ em 245,000 VND','Adults VND 490,000 · children VND 245,000','成人 490,000 越南盾 · 儿童 245,000 越南盾','성인 490,000동 · 어린이 245,000동'),
    managerSource:'https://nuithantai.vn/dhc-suoi-doi-vinh-du-nhan-giay-khen-cua-so-van-hoa-the-thao-va-du-lich-da-nang/',
  },
  'an-bang-beach': {free:true,source:city+'web/dng/w/gia-co-bo-bien-dung-la-chan-ben-vung-cho-bo-bien-hoi-an'},
  'tra-que-village': {source:tariffs,hours:'08:00–18:00',fee:'35,000 VND'},
  'thanh-ha-pottery-village': {source:tariffs,hours:'08:00–17:30',fee:'35,000 VND'},
  'bay-mau-coconut-forest': {source:tariffs,hours:'08:00–18:00',fee:'30,000 VND'},
  'my-son-sanctuary': {source:tariffs,manager:line('Ban Quản lý Di sản Văn hóa thế giới Mỹ Sơn','Mỹ Sơn World Cultural Heritage Management Board','美山世界文化遗产管理委员会','미선 세계문화유산 관리위원회'),hours:'06:00–18:00',fee:line('Khách Việt Nam 100,000 VND · khách quốc tế 150,000 VND','Vietnamese visitors VND 100,000 · international visitors VND 150,000','越南游客 100,000 越南盾 · 国际游客 150,000 越南盾','베트남 방문객 100,000동 · 해외 방문객 150,000동')},
  'buddhist-culture-museum': {source:tourism+'bao-tang-vien-nghe-thuat/bao-tang-van-hoa-phat-giao',manager:line('Chùa Quán Thế Âm','Quán Thế Âm Pagoda','观世音寺','꽌테엄 사원')},
  'kim-bong-carpentry-village': {source:tariffs,hours:'08:00–17:30',fee:'35,000 VND'},
};

const daNang = 'https://www.google.com.vn/travel/hotels/entity/CgoIm5DZldS2s69sEAE?gl=vn&hl=en';
const hoiAn = 'https://www.google.com/travel/hotels/entity/ChoIwpjY8rX84Z26ARoNL2cvMTFoM3g1NXlwZBAB';
const bang = 'https://www.google.com/travel/hotels/entity/ChoI2JHn0a_UjvflARoNL2cvMTFmcXRzcWp0dhAB';
const villa = 'https://www.google.com/travel/hotels/entity/ChkIrYa52sn1rfE9Gg0vZy8xMXlmNjh2bDRrEAE';
const rating = (score: number, count: number, source: string) => ({score,count,source,checked:'2026-12-11'});
export const ratingSnapshots: Record<string, ReturnType<typeof rating>> = {
  'han-market': rating(3.9,46386,daNang),
  'danang-cathedral': rating(4.3,2777,daNang),
  'cham-museum': rating(4.2,8323,daNang),
  'han-river-bridge': rating(4.6,4937,daNang),
  'dragon-bridge': rating(4.5,10078,daNang),
  'my-khe': rating(4.7,4772,daNang),
  'an-bang-beach': rating(4.3,18799,hoiAn),
  'tra-que-village': rating(4.4,180,hoiAn),
  'thanh-ha-pottery-village': rating(4.3,9932,bang),
  'bay-mau-coconut-forest': rating(4.1,2874,hoiAn),
  'fujian-hall': rating(4.4,2000,villa),
  'tan-ky': rating(4.2,1377,villa),
};

export const guideDestinations: Record<string, string> = {
  'di-bo-cho-con-den-cho-han':'han-market',
  'cho-con-den-nha-tho-da-nang':'danang-cathedral',
  'cho-con-den-bao-tang-dieu-khac-cham':'cham-museum',
  'cho-con-den-bao-tang-da-nang':'da-nang-museum',
  'cho-con-den-cau-rong':'dragon-bridge',
  'bien-my-khe-den-cho-con':'my-khe',
};
