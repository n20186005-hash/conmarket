export const languages = ['vi', 'en', 'zh', 'ko'] as const;
export type Language = typeof languages[number];
const line = (vi: string, en: string, zh: string, ko: string) => ({vi, en, zh, ko});
export const labels = {
  nearby: line('Khám phá từ Chợ Cồn','Explore from Con Market','从昆市场出发','꼰 시장에서 출발하는 여행'),
  map: line('Chỉ đường','Directions','路线导航','길 찾기'),
  about: line('Di sản và đơn vị phụ trách','Heritage and stewardship','历史与管理','역사와 관리'),
  walk: line('Đi lại và tham quan','Getting there and walking route','交通与步行路线','교통과 도보 동선'),
  look: line('Góc quan sát','What to look for','观察与拍摄','관찰과 촬영'),
  faq: line('Hỏi trước khi đi','Before you go','出发前问答','방문 전 질문'),
  q: line('Cần kiểm tra gì trước chuyến đi?','What should I check before going?','出发前需要核对什么？','출발 전 무엇을 확인할까요?'),
  link: line('Thông tin của điểm đến','Visitor information','景点资料','방문 안내'),
  more: line('Kết hợp trong cùng tuyến','Pair with this visit','同一线路可顺游','함께 둘러볼 곳'),
  home: line('Chợ Cồn','Con Market','昆市场','꼰 시장'),
  source: line('Quản lý và bảo tồn','Management and conservation','管理与保护','관리와 보존'),
  image: line('Địa điểm trên bản đồ','Locate this place on the map','在地图上查看此地','지도에서 장소 보기'),
};
export const groups = {
 cham: {
 title:line('Điêu khắc Chăm bên sông Hàn','Cham sculpture by the Han River','韩江畔的占婆雕刻','한강 강변의 참 조각'),
 about:line('Bảo tàng Điêu khắc Chăm Đà Nẵng bảo quản và trưng bày bộ sưu tập. Các phòng mang tên địa điểm tìm thấy hiện vật, ghi lại những trung tâm tôn giáo và nghệ thuật khác nhau của Champa.','The Da Nang Museum of Cham Sculpture cares for the collection. Its galleries use the places where objects were found to trace the religious and artistic centres of Champa.','岘港占婆雕刻博物馆负责收藏与展陈。各展厅以文物发现地梳理占婆不同地区的宗教与艺术传统。','다낭 참 조각 박물관이 소장품을 보존하고 전시합니다. 전시실은 유물 출토지를 따라 참파의 종교와 예술 중심지를 소개합니다.'),
 route:line('Từ Chợ Cồn đi về bờ tây cầu Rồng và vào bảo tàng ở đường 2 Tháng 9. Các bộ sưu tập đều ở trong cùng tòa nhà; hãy dùng sơ đồ phòng ở quầy vé.','Travel from Con Market to the west end of Dragon Bridge and enter the museum on 2 Tháng 9 Street. The galleries share one museum entrance. Use the floor plan at the ticket desk.','从昆市场前往龙桥西端，在九月二日街进入博物馆。各展厅共用一个入口，入馆后按售票处的楼层图找展厅。','꼰 시장에서 용다리 서쪽으로 이동해 9월 2일 거리의 박물관으로 들어가세요. 각 전시실은 입구를 공유하므로 매표소의 층별 지도를 활용하세요.'),
 advice:line('Kiểm tra giờ vào cửa cuối và phòng có mở hôm đó không. Khi chụp ảnh, tuân theo hướng dẫn từng phòng và giữ khoảng cách với hiện vật.','Check last admission and whether the gallery is open that day. Follow the room’s photography notice and leave space around the objects.','核对最晚入场时间与当天开放的展厅。按展厅标志拍摄，和展品保持距离。','마지막 입장 시각과 당일 개방 전시실을 확인하세요. 촬영 안내를 따르고 유물과 거리를 두세요.'),
 url:'https://danangfantasticity.com/en/places-to-go/museum-of-cham-sculpture',authority:'https://danangfantasticity.com/en/overview-da-nang-museum-of-cham-sculpture'
 },
 marble: {
 title:line('Hang động và chùa Ngũ Hành Sơn','Caves and pagodas of the Marble Mountains','五行山洞窟与寺院','오행산의 동굴과 사찰'),
 about:line('Ban Quản lý Di tích Danh thắng Ngũ Hành Sơn phụ trách tuyến tham quan của di tích quốc gia đặc biệt. Các hang tự nhiên, bia khắc và chùa tạo thành một cảnh quan hành hương; quy định hành lễ do từng chùa hướng dẫn.','The Ngũ Hành Sơn Relic and Landscape Management Board oversees visits to this nationally protected landscape. Natural caves, inscriptions and temples grew into a pilgrimage circuit. Each temple sets rules for worship.','五行山遗迹名胜管理委员会负责这一国家级保护地的游览管理。天然洞窟、题刻和寺庙构成朝圣路线，各寺院另有礼拜规定。','오행산 유적·명승 관리위원회가 국가 보호 경관의 관람을 관리합니다. 천연 동굴과 비문, 사찰이 순례길을 이루며 예배 지침은 각 사찰에서 안내합니다.'),
 route:line('Từ chợ đi xe về phía nam tới khu Ngũ Hành Sơn. Xuống xe ở chân núi, xem sơ đồ cổng và chỉ dẫn riêng cho điểm muốn đến trước khi leo.','Take a vehicle south from the market to Ngũ Hành Sơn. Get out at the foot of the mountains and match the signed gate and path to your destination before climbing.','从昆市场乘车向南至五行山。在山脚下车，先对照园区图确认目标所在入口及步道，再开始上行。','꼰 시장에서 남쪽 오행산까지 차량으로 가세요. 산기슭에서 하차한 뒤 안내도에서 목적지에 맞는 입구와 길을 확인하세요.'),
 advice:line('Hỏi quầy vé về cổng, bậc đá và đoạn đang đóng. Vé lên Thủy Sơn và lối vào Âm Phủ có thể được kiểm soát riêng.','Ask the ticket desk about gates, stairs and closures. Water Mountain and Âm Phủ Cave have separate admission arrangements.','在售票处询问开放入口、阶梯与临时封闭路段。水山登山入口与阴府洞入口分别检票。','매표소에서 개방된 문과 계단, 통제 구간을 확인하세요. 수산과 암푸 동굴은 입장 절차가 다릅니다.'),
 url:'https://danangfantasticity.com/en/places-to-go/marble-mountains',authority:'https://nguhanhson.org/'
 },
 beach:{
 title:line('Những bãi biển phía đông','East-coast beaches','岘港东部海岸','다낭 동쪽 해안'),
 about:line('Ban Quản lý bán đảo Sơn Trà và các bãi biển du lịch Đà Nẵng phụ trách dịch vụ bãi biển du lịch. Hoạt động đánh cá và vui chơi vẫn cùng hiện diện trên dải bờ biển đô thị này.','The Sơn Trà Peninsula and Da Nang Tourist Beaches Management Board coordinates services on the city’s tourist beaches. Fishing and recreation share this urban coastline.','山茶半岛与岘港旅游海滩管理委员会负责旅游海滩服务。这段城市海岸仍同时承担渔业生产与休闲游憩功能。','선짜 반도 및 다낭 관광해변 관리위원회가 관광 해변의 서비스를 담당합니다. 이 도시 해안에서는 어업과 여가 활동이 함께 이루어집니다.'),
 route:line('Từ Chợ Cồn qua sông Hàn, đi xe đến đúng lối xuống bãi công cộng ghi trên bản đồ. Đoạn đi bộ bắt đầu ở lối xuống biển chứ không phải từ đường trong khu nghỉ dưỡng.','Cross the Han River from Con Market and ride to the named public beach access. Begin the walk at the public entrance rather than a resort driveway.','从昆市场过韩江，乘车到地图标识的公共海滩通道。以公共入口为步行起点，避开度假酒店的内部车道。','꼰 시장에서 한강을 건너 해당 공공 해변 입구까지 이동하세요. 리조트 진입로 대신 공공 통로에서 산책을 시작하세요.'),
 advice:line('Đọc cờ và biển thông báo ngay tại bãi, hỏi cứu hộ trước khi xuống nước. Chọn đi trên cát khi khu bơi đóng.','Read the flags and signs at the access point and check with the lifeguards before entering the water. If swimming is closed, keep your visit on the sand.','看入口处的旗帜和告示，下水前询问救生员。泳区关闭时沿岸步行即可。','입구의 깃발과 안내문을 보고 입수 전 안전요원에게 확인하세요. 수영이 금지된 날에는 모래사장에서 산책하세요.'),
 url:'https://danangfantasticity.com/en/danang-beaches',authority:'https://cttdt.danangportal.gov.vn/en/web/eng-dng/w/maintaining-the-appeal-of-da-nangs-beach-tourism'
 },
 hoian:{
 title:line('Một ngày ở phố cổ Hội An','A day in Hội An Ancient Town','会安古城一日游','호이안 옛 도시 당일 여행'),
 about:line('Trung tâm Bảo tồn Di sản Văn hóa Thế giới Hội An phụ trách công tác bảo tồn chung của phố cảng lịch sử. Trong khu di sản có cả nhà dân và cơ sở tín ngưỡng; người trông coi tại điểm hướng dẫn phạm vi được vào.','The Hội An World Cultural Heritage Conservation Center oversees conservation across the historic trading port. The heritage area includes family property and places of worship. Local custodians indicate which spaces visitors may enter.','会安世界文化遗产保护中心统筹历史商港的保护。遗产区内有家族私宅和宗教场所，可参观范围由各处看护人指引。','호이안 세계문화유산 보존센터가 옛 무역항의 유산 보존을 총괄합니다. 유산 구역에는 개인 주택과 예배 장소도 있어 각 현장 관리인이 관람 가능 구역을 안내합니다.'),
 route:line('Đây là chuyến đi Hội An riêng sau buổi chợ, không phải đoạn đi bộ trong trung tâm Đà Nẵng. Đi xe đến rìa khu phố cổ, xem sơ đồ vé rồi đi bộ theo tên đường.','Plan a separate trip to Hội An after the market. Take road transport to the edge of the old town, pick up the ticket map and continue on foot along the street shown below.','这是逛完昆市场后另行安排的会安行程。乘车到古城外围，领取古城参观图，再按下方街名步行。','꼰 시장 관람 후 별도로 호이안 일정을 잡으세요. 차량으로 옛 도시 가장자리까지 가서 관람 지도를 받고 아래 거리를 따라 걸으세요.'),
 advice:line('Hỏi quầy vé phố cổ xem điểm này có nằm trong lựa chọn trong ngày không. Giữ cuống vé và hỏi tại cửa trước khi chụp ảnh trong nhà hoặc gian thờ.','Ask the old-town ticket office whether this site is included in the day’s choices. Keep the ticket stub and ask before photographing an interior or altar.','在古城售票处核对当天可选参观点。保留票根，在宅内或祭坛拍摄前请先询问。','고도 매표소에서 이 장소가 당일 관람권에 포함되는지 확인하세요. 표를 보관하고 실내나 제단을 찍기 전 허락을 구하세요.'),
 url:'https://www.hoianworldheritage.org.vn/en/news/Useful-Information/hoi-an-tourism-information-735.hwh',authority:'https://hoianheritage.net/en/about/Functions-And-Duties-6.html'
 }
};

const tourism = 'https://danangfantasticity.com/en/';
const peninsula = 'https://sontra.danang.vn/index.php/quan-ly-va-khai-thac-du-lich-son-tra/';
function group(title: ReturnType<typeof line>, about: ReturnType<typeof line>, route: ReturnType<typeof line>, advice: ReturnType<typeof line>, url = tourism) {
  return {title, about, route, advice, url, authority: url};
}

export const nearbyGroups = {
  ...groups,
  city: group(
    line('Chợ và di sản Hải Châu','Markets and heritage in Hải Châu','海洲市场与历史建筑','하이쩌우 시장과 역사 유산'),
    line('Những phố lâu đời ở bờ tây sông Hàn nối các chợ, bảo tàng và nơi thờ tự.','The older streets on the west bank link markets, museums and places of worship.','韩江西岸的老街串起市场、博物馆与宗教场所。','한강 서안의 오래된 거리가 시장과 박물관, 예배 장소를 잇습니다.'),
    line('Ra chợ từ đường Hùng Vương. Đi bộ tới các điểm cùng khu phố, hoặc đặt taxi tới đường Duy Tân.','Leave the market via Hùng Vương. Walk to stops in the same neighbourhood or take a taxi for Duy Tân.','从雄王街出市场。同街区景点可步行，去维新街可打车。','훙브엉 거리로 시장을 나와 같은 동네는 걷고 주이떤 거리는 택시를 이용하세요.'),
    line('Dành buổi sáng cho chợ và phố, rồi chọn một điểm trong nhà lúc nắng gắt.','Spend the morning in the markets and streets, then choose an indoor stop for the hottest hours.','早上逛市场和街巷，最热的时候安排室内景点。','오전에는 시장과 거리를 보고 가장 더운 시간에는 실내 명소를 고르세요.'),
  ),
  river: group(
    line('Hai bờ sông Hàn','Both banks of the Han River','韩江两岸','한강 양쪽 강변'),
    line('Các cầu nối bờ Bạch Đằng và Trần Hưng Đạo. Công viên và lối đi ven sông là các điểm dừng trên tuyến.','The bridges connect the Bạch Đằng and Trần Hưng Đạo banks. Parks and waterfront paths provide stops along the route.','几座桥连起白藤街与陈兴道街两岸，沿途有河滨步道与公园可以停留。','다리는 박당과 쩐흥다오 강변을 잇고 공원과 산책로는 중간에 쉬어 가기 좋습니다.'),
    line('Từ chợ ra Bạch Đằng. Với điểm ở bờ đông, đặt xe đến đúng lối vào bên kia sông.','Head to Bạch Đằng from the market. For stops on the east bank, select the visitor entrance across the river as your drop-off.','从市场到白藤街，去东岸景点时把江对岸的游客入口设为落客点。','시장에서 박당 거리로 가세요. 동안 명소는 강 건너 방문객 입구에서 내리세요.'),
    line('Dùng lối ven sông và các điểm sang đường. Dừng ngoài luồng xe khi chụp ảnh.','Use waterfront paths and crossings. Step clear of traffic to take photos.','沿江边步道行走，从行人过街点过马路。在车流以外的位置拍照。','강변 산책로와 횡단보도를 이용하고 촬영할 때는 차도에서 벗어나세요.'),
    tourism + 'hint-where-should-we-go-in-da-nang-at-night',
  ),
  peninsula: group(
    line('Bán đảo Sơn Trà','Sơn Trà Peninsula','山茶半岛','선짜 반도'),
    line('Đường Hoàng Sa nối các điểm ven biển với đường lên sườn núi.','Hoàng Sa road links coastal stops with the roads up the hillside.','黄沙路连接海边景点和上山道路。','호앙사 도로가 해안 명소와 산비탈로 오르는 길을 잇습니다.'),
    line('Đi xe qua sông Hàn và theo đường Hoàng Sa. Hỏi tại chốt về tuyến và phương tiện được phép trước khi lên núi.','Cross the Han River by vehicle and follow Hoàng Sa. Ask at the checkpoint about permitted routes and vehicles before heading uphill.','乘车过韩江后沿黄沙路行驶。上山前在检查站确认允许通行的路线和车辆。','차량으로 한강을 건너 호앙사 도로를 따라가세요. 올라가기 전에 통제소에서 허용 노선과 차량을 확인하세요.'),
    line('Chỉ đi trên tuyến mở cho khách, xuống núi khi tầm nhìn giảm và không cho khỉ ăn.','Stay on open visitor routes, go back down when visibility drops and keep food away from monkeys.','沿对游客开放的路线游览，能见度下降时下山，请勿喂猴。','개방된 방문객 노선만 이용하고 시야가 나빠지면 내려오세요. 원숭이에게 먹이를 주지 마세요.'),
    peninsula,
  ),
  bay: group(
    line('Vịnh Đà Nẵng và vùng núi phía tây','Da Nang Bay and the western hills','岘港湾与西部山区','다낭만과 서쪽 산지'),
    line('Từ trung tâm có thể đi riêng đến bờ vịnh, đèo Hải Vân hoặc vùng núi phía tây.','Separate trips from the centre reach the bay shore, Hải Vân Pass and the western hills.','从市中心可分别前往海湾岸边、海云关或西部山区。','도심에서 만의 해안, 하이반 고개 또는 서쪽 산지로 각각 다녀올 수 있습니다.'),
    line('Đặt xe đến đúng điểm trên bản đồ và hẹn giờ đón về. Chừa thêm thời gian cho đường đèo.','Book a ride to the named map destination and arrange your return pick-up. Allow extra time on pass roads.','按地图地点约车，并先约好返程接车时间。走盘山公路时多留时间。','지도에 표시된 목적지까지 차량을 예약하고 돌아올 픽업 시간을 정하세요. 고갯길에는 시간을 더 잡으세요.'),
    line('Xem thời tiết trước chuyến đi. Mỗi buổi chọn một điểm chính để có thời gian đi và về.','Check the weather before leaving and choose one main stop per half-day to allow for the return trip.','出发前查天气，每半天挑一个主要景点，给往返留足时间。','출발 전에 날씨를 확인하고 왕복 시간을 고려해 반나절에 주요 명소 한 곳을 고르세요.'),
  ),
  satellite: group(
    line('Làng nghề và biển quanh Hội An','Craft villages and beaches around Hội An','会安周边村落与海滩','호이안 주변 공예 마을과 해변'),
    line('Làng nghề, bờ biển và vùng dừa nước nằm ngoài lõi phố cổ Hội An.','Craft villages, the coast and nipa waterways lie outside the old-town core.','手工艺村、海岸与水椰林在会安古城核心区以外。','공예 마을과 해안, 니파야자 수로는 호이안 구시가지 밖에 있습니다.'),
    line('Đi xe trực tiếp đến điểm đã chọn. Từ phố cổ, chọn xe cho đoạn cuối hoặc đạp xe trên đường làng phù hợp.','Ride directly to your destination. From the old town, book the final leg or cycle where the village roads suit it.','从岘港乘车直达，从古城出发则可约车走最后一段，或在合适的村道骑行。','목적지까지 차량으로 이동하세요. 구시가지에서는 마지막 구간에 차량을 이용하거나 적합한 마을길에서 자전거를 타세요.'),
    line('Hỏi giá và phạm vi tham quan tại điểm đón trước khi đặt hoạt động.','Ask about the price and what is included at reception before booking an activity.','预约体验前先在接待点问清价格与包含项目。','체험을 예약하기 전에 안내소에서 가격과 포함 항목을 물어보세요.'),
    'https://www.hoianworldheritage.org.vn/en/',
  ),
};

export const visitLabels = {
  photoNotes: line('Góc chụp và chi tiết nên xem','Photo spots and details','拍照机位与观察重点','촬영 위치와 관찰 포인트'),
  seePhoto: line('Xem ảnh địa điểm','See the site photo','查看实景照片','명소 실경 사진 보기'),

  basics: line('Thông tin tham quan','Visitor information','游览基本信息','방문 기본 정보'),
  address: line('Địa chỉ','Address','地址','주소'),
  management: line('Đơn vị phụ trách','Management','管理主体','관리 주체'),
  hours: line('Giờ mở cửa','Opening hours','开放时间','운영 시간'),
  admission: line('Vé tham quan','Admission','门票','입장료'),
  check: line('Xem thông tin tại điểm','Check the venue information','查看景点公告','현장 안내 보기'),
  travel: line('Chỉ đường từ Chợ Cồn','Directions from Con Market','从昆市场导航','꼰 시장에서 길 찾기'),
  route: line('Lộ trình gợi ý','Suggested route','推荐游览路线','추천 관람 동선'),
  reviews: line('Điểm số và nhận xét của khách','Visitor ratings and reviews','游客评分与评价','방문객 평점과 후기'),
  checked: line('Tra cứu ngày','Accessed','查询日期','확인 날짜'),
  reviewLink: line('Đọc nhận xét trên Google Maps','Read reviews on Google Maps','在 Google 地图查看评价','Google 지도에서 후기 보기'),
  details: line('Xem hướng dẫn tham quan','Read the visitor guide','查看景点详情','명소 방문 안내 보기'),
  where: line('Điểm tham quan nằm ở đâu?','Where is the visitor entrance?','景点位置在哪里？','명소 위치는 어디인가요?'),
  price: line('Xem giờ và vé ở đâu?','Where can I check hours and tickets?','在哪里查开放时间和门票？','운영 시간과 입장료는 어디에서 확인하나요?'),
  travelQ: line('Đi từ Chợ Cồn thế nào?','How do I get there from Con Market?','从昆市场怎么去？','꼰 시장에서 어떻게 가나요?'),
  onward: line('Có thể kết hợp với những điểm nào?','What else can I visit on the same outing?','同一趟行程还能去哪？','같은 여정에 어디를 더 들를 수 있나요?'),
};
