import type { Language } from './nearby-copy';

type Text = Record<Language, string>;
const line = (vi: string, en: string, zh: string, ko: string): Text => ({vi, en, zh, ko});

export const planningLabels = {
  intro: line('Bắt đầu chuyến tham quan','Start your visit','探索与引言','여행 시작하기'),
  focus: line('Điểm nổi bật','Highlights','景区特色','주요 볼거리'),
  tips: line('Gợi ý tham quan','Visit tips','游览建议','관람 팁'),
  duration: line('Thời gian nên dành','Suggested visit length','建议停留','권장 체류 시간'),
  minutes: line('phút','minutes','分钟','분'),
  hours: line('giờ','hours','小时','시간'),
  transport: line('Cách đến','Getting there','交通方式','가는 방법'),
  final: line('Địa chỉ và bản đồ','Address and map','交通指南与地图','주소와 지도'),
  etiquette: line('Lưu ý tại điểm','Visitor notes','游览须知','방문 유의 사항'),
  stay: line('Chọn khu lưu trú','Where to stay','住宿建议','숙소 지역 선택'),
  faqDuration: line('Nên dành bao lâu để tham quan?','How long should I allow?','建议留多久游览？','관람 시간은 얼마나 잡으면 좋나요?'),
  galleryDuration: line('Thời gian này tính cho riêng phòng trưng bày.','This is time for the gallery alone.','这是单个展厅的建议时间。','이 전시실만 둘러보는 데 필요한 시간입니다.'),
  faqBase: line('Nên ở khu nào để đi thuận tiện?','Where should I stay for an easy visit?','住在哪一带出行比较方便？','어느 지역에 묵으면 방문하기 편한가요?'),
  free: line('Miễn phí vào khu công cộng','Free entry to the public area','公共区域免费进入','공공 구역 무료 입장'),
};

const cityStay = line(
  'Ở quanh Trần Phú hoặc Bạch Đằng để đi bộ giữa chợ, bảo tàng và bờ tây sông Hàn.',
  'Base yourself around Trần Phú or Bạch Đằng to walk between markets, museums and the west bank.',
  '住在陈富街或白藤街一带，方便步行往返市场、博物馆和韩江西岸。',
  '쩐푸나 박당 거리 근처에 묵으면 시장과 박물관, 한강 서안을 걸어서 오갈 수 있습니다.',
);
const coastStay = line(
  'Ở gần Võ Nguyên Giáp nếu muốn đi bộ ra biển và đi xe ngắn tới đầu phía đông các cầu.',
  'Stay near Võ Nguyên Giáp for quick walks to the beach and short rides to the eastern ends of the bridges.',
  '想步行到海滩、短程乘车到各桥东端，可住武元甲街附近。',
  '해변은 걸어서, 다리 동쪽 입구는 짧은 차량 이동으로 가려면 보응우옌잡 거리 근처에 묵으세요.',
);

export const stayByGroup: Record<string, Text> = {
  city: cityStay, river: cityStay, cham: cityStay,
  beach: coastStay, peninsula: coastStay, marble: coastStay,
  bay: line('Ở trung tâm Đà Nẵng nếu đi nhiều điểm; hẹn xe khứ hồi riêng cho chuyến đèo hoặc vùng núi.','Stay in central Da Nang if combining sights. Arrange the return ride in advance for the pass or western hills.','若要兼顾多处景点，可住岘港市中心。去山口或西部山区时先约好返程车。','여러 명소를 볼 계획이면 다낭 도심에 묵고 고개나 서쪽 산지는 돌아오는 차량을 미리 정하세요.'),
  hoian: line('Ở rìa phố cổ Hội An để dễ đi bộ tới các nhà cổ và hội quán.','Stay on the edge of Hội An old town for walks to historic houses and assembly halls.','住在会安古城边缘，便于步行到古宅和会馆。','호이안 구시가지 가장자리에 묵으면 고택과 회관을 걸어서 둘러보기 좋습니다.'),
  satellite: line('Chọn Hội An nếu còn đi làng nghề hoặc biển. Với Mỹ Sơn, đặt xe khứ hồi từ nơi lưu trú.','Choose Hội An for craft-village or beach outings. For Mỹ Sơn, arrange a round trip from your accommodation.','还要逛手工艺村或海滩，可住会安。去美山圣地时从住宿地约往返车。','공예 마을이나 해변도 갈 예정이면 호이안에 묵으세요. 미선은 숙소에서 왕복 차량을 예약하세요.'),
};

const publicWalk = {
  timing:line('Đi khi trời còn sáng nếu muốn nhìn kết cấu; quay lại sau khi lên đèn để chụp cảnh đêm.','Go before dark to see the structure, then return after the lights come on for night photos.','想看清结构可在天黑前到，亮灯后再拍夜景。','구조를 살펴보려면 해 지기 전에 가고 조명이 켜진 뒤 야경을 찍으세요.'),
  note:line('Dùng lối dành cho người đi bộ và điểm sang đường. Dừng ngoài luồng xe để chụp ảnh.','Use pedestrian routes and crossings. Step clear of traffic before stopping for photos.','走人行通道和过街点，离开车流后再停下来拍照。','보행로와 횡단보도를 이용하고 차량 통행을 벗어난 곳에서 사진을 찍으세요.'),
};
const indoor = {
  timing:line('Đi vào đầu buổi để có thời gian đọc nhãn và chọn phòng trước khi đông.','Arrive early in the session for time to read labels and choose rooms before they fill up.','开馆后早点到，趁人少先看展签，再挑想细看的展厅。','개관 시간대에 일찍 가면 관람객이 많아지기 전에 작품 설명을 읽고 전시실을 고를 수 있습니다.'),
  note:line('Xem biển chỉ dẫn chụp ảnh ở từng phòng; giữ lối đi thông thoáng khi dừng đọc nhãn.','Check photography signs in each room and leave space for others when stopping to read.','看各展厅的拍摄标示，停下来读展签时给其他游客留出通道。','전시실별 촬영 안내를 확인하고 설명을 읽으며 멈출 때는 통로를 비워 주세요.'),
};
const worship = {
  timing:line('Chọn ban ngày để xem kiến trúc. Chừa lối và giữ yên lặng khi có người hành lễ.','Go in daylight to see the architecture. Keep entrances clear and voices low during worship.','白天到访更容易看清建筑，遇到礼拜请保持安静并让出入口。','건축을 보기에는 낮이 좋습니다. 예배 중에는 입구를 비워 두고 조용히 관람하세요.'),
  note:line('Che vai và đầu gối khi vào gian thờ; hỏi người trực trước khi chụp bên trong.','Cover shoulders and knees in worship areas and ask the attendant before taking indoor photos.','进入礼拜区时遮住肩膀和膝盖，在室内拍照前先问值守人员。','예배 구역에서는 어깨와 무릎을 가리고 실내 촬영은 관리인에게 먼저 물어보세요.'),
};
const nature = {
  timing:line('Dành lịch ban ngày để còn thời gian đổi tuyến nếu tầm nhìn hoặc đường đi thay đổi.','Plan a daylight visit so there is time to change routes if visibility or access changes.','把行程排在白天，遇到能见度或通行变化时还来得及调整路线。','시야나 통행 상황이 달라져도 동선을 바꿀 수 있도록 낮 시간에 방문하세요.'),
  note:line('Bám lối mở cho khách, mang nước và giữ khoảng cách với mép đá hoặc sườn dốc.','Stay on open visitor paths, carry water and keep clear of rock edges and steep slopes.','沿开放步道行走，自备饮水，与崖边和陡坡保持距离。','개방된 관람로를 이용하고 물을 챙기며 바위 가장자리와 급경사는 피하세요.'),
};
const market = {
  timing:line('Đi sớm trong khung giờ bán hàng để xem quầy hoạt động và còn thời gian so sánh trước khi mua.','Go early in the trading session to see the stalls in action and leave time to compare before buying.','在营业时段前段到访，可以看到摊位忙碌的样子，也有时间比价。','영업 시간대 초반에 가면 장사하는 모습을 보고 물건을 비교할 여유가 있습니다.'),
  note:line('Hỏi giá theo phần, theo cân hoặc theo mét trước khi chốt; dừng sát mép để giữ lối giữa quầy.', 'Confirm the price by portion, weight or length before buying, and step aside to keep stall aisles clear.', '成交前问清按份、按重量还是按长度计价，停留时站到通道边。','구매 전에 개수·무게·길이 중 어떤 기준으로 가격이 붙는지 확인하고 통로 가장자리에서 멈추세요.'),
};
const craft = {
  timing:line('Đi buổi sáng để còn thời gian xem xưởng hoặc vườn rồi chọn hoạt động phù hợp.','Go in the morning to look around the workshop or garden before choosing an activity.','上午到访，先看工坊或菜园，再挑适合的体验。','오전에 가서 공방이나 텃밭을 둘러본 뒤 체험을 고르세요.'),
  note:line('Đi trên lối chung và hỏi trước về giá, thời lượng hoặc chụp ảnh khi vào khu làm việc.', 'Keep to shared paths and ask about price, duration and photography before entering a working area.', '沿公共小路走。进入工作区前，先问清体验价格、时长及能否拍照。','공용 길로 다니고 작업 구역에 들어가기 전에 체험 가격·시간·촬영 가능 여부를 물어보세요.'),
};
const profiles = {publicWalk, indoor, worship, nature, market, craft};
type Profile = keyof typeof profiles;
const visits: Record<string, [Profile, string]> = {
  'cham-museum':['indoor','60–90'], 'my-son-gallery':['indoor','10–20'], 'tra-kieu-gallery':['indoor','10–20'],
  'dong-duong-gallery':['indoor','10–20'], 'thap-mam-gallery':['indoor','10–20'],
  'thuy-son':['nature','90–150'], 'huyen-khong':['nature','15–30'], 'am-phu':['nature','25–45'],
  'tang-chon':['nature','15–25'], 'hoa-nghiem':['nature','10–20'], 'tam-thai':['worship','15–30'],
  'linh-ung-thuy-son':['worship','20–35'], 'vong-giang-dai':['nature','10–20'], 'vong-hai-dai':['nature','10–25'],
  'my-khe':['nature','60–120'], 'pham-van-dong':['nature','45–90'], 'bac-my-an':['nature','45–90'], 'non-nuoc':['nature','45–90'],
  'japanese-bridge':['publicWalk','15–30'], 'quan-cong':['worship','20–35'], 'fujian-hall':['worship','20–40'],
  'cantonese-hall':['worship','20–35'], 'chaozhou-hall':['worship','15–30'],
  'tan-ky':['craft','20–35'], 'phung-hung':['craft','20–35'], 'duc-an':['craft','20–30'],
  'trade-ceramics':['indoor','25–45'], 'sa-huynh':['indoor','25–45'], 'folk-culture':['indoor','35–60'],
  'tran-chapel':['worship','20–35'], 'cam-pho':['worship','15–30'],
  'han-market':['market','45–90'], 'danang-cathedral':['worship','20–40'],
  'da-nang-museum':['indoor','60–120'], 'fine-arts-museum':['indoor','45–90'],
  'dien-hai-citadel':['publicWalk','30–60'], 'phap-lam-pagoda':['worship','20–40'],
  'cao-dai-temple':['worship','20–40'], 'ho-chi-minh-museum':['indoor','45–90'],
  'dragon-bridge':['publicWalk','30–60'], 'han-river-bridge':['publicWalk','20–45'],
  'tran-thi-ly-bridge':['publicWalk','20–45'], 'thuan-phuoc-bridge':['publicWalk','20–45'],
  'love-bridge':['publicWalk','20–40'], 'apec-park':['publicWalk','25–45'],
  'son-tra-night-market':['market','45–90'], 'east-sea-park':['publicWalk','30–60'],
  'linh-ung-son-tra':['worship','45–75'], 'dong-dinh-museum':['indoor','45–75'],
  'ban-co-peak':['nature','25–45'], 'son-tra-banyan':['nature','20–40'],
  'nam-o-reef':['nature','30–60'], 'hai-van-gate':['nature','35–60'],
  'ba-na-hills':['nature','4–6 h'], 'than-tai-hot-springs':['nature','3–5 h'],
  'an-bang-beach':['nature','60–120'], 'tra-que-village':['craft','45–90'],
  'thanh-ha-pottery-village':['craft','45–90'], 'bay-mau-coconut-forest':['craft','60–90'],
  'my-son-sanctuary':['nature','90–120'], 'buddhist-culture-museum':['indoor','30–60'],
  'kim-bong-carpentry-village':['craft','45–90'],
};

const groupProfile: Record<string, Profile> = {cham:'indoor', marble:'nature', beach:'nature', hoian:'craft'};

export function planVisit(slug: string, group: string) {
  const [profile, duration] = visits[slug] ?? [groupProfile[group] ?? 'publicWalk', undefined];
  return {...profiles[profile], duration, stay:stayByGroup[group]};
}
