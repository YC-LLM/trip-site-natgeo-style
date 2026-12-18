// 西雅圖（華盛頓州）兩週冬之旅。金額是估計，不是報價；所有時間都是西雅圖當地時間。
// 住宿只寫到地區，經緯度是地區的大概位置。
window.ITINERARY = {
  "title": "我的兩週西雅圖冬之旅",
  "country": "US",
  "start_date": "某月某日",
  "length_days": 14,
  "rates_to_twd": { "USD": 33.1, "JPY": 0.2045, "KRW": 0.0249, "TWD": 1 },
  "rates_date": "2026-12-17",
  "days": [
    {
      "day": 1,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "items": [
        { "start": "07:30", "end": "18:30", "kind": "transit", "name": "飛機：桃園機場 → 西雅圖塔科馬國際機場（SEA）", "lat": 47.4502, "lng": -122.3088, "cost": 32000, "currency": "TWD", "walk_km": 1.0, "wikivoyage": "Seattle", "note": "台北飛西雅圖的直飛班機（長榮、華航、星宇）多在台灣時間晚上 23:00–23:40 起飛，飛約 11 小時，當地同一天傍晚抵達。機票為寒假旺季來回估價（含第 14 天回程）。入境美國需先申請 ESTA。" },
        { "start": "20:00", "end": "20:45", "kind": "transit", "name": "輕軌 Link 1 Line：機場 → Westlake 站", "lat": 47.6116, "lng": -122.3370, "cost": 3, "currency": "USD", "walk_km": 0.8, "note": "降落後入境、領行李約要 45–90 分鐘，預留 1.5 小時再搭車。輕軌單一票價 US$3（已查證）。出關後沿指標走約 10 分鐘到機場輕軌站。可買 ORCA 卡，市區公車、輕軌、單軌電車、渡輪都能用。Westlake 站步行約 5 分鐘到飯店。" },
        { "start": "21:00", "end": "21:45", "kind": "food", "name": "市中心晚餐（簡單吃，早點休息調時差）", "lat": 47.6105, "lng": -122.3390, "cost": 30, "currency": "USD", "walk_km": 0.5, "note": "交通：飯店放行李後在附近簡單吃，步行 5 分鐘。 美食推薦：Ivar's Acres of Clams（54 號碼頭的老字號炸魚薯條、蛤蜊巧達湯，週五餐廳約營業到 23:00、外帶窗口到 21:00；從飯店下坡走到 54 號碼頭約 12–15 分鐘，是估計值）。" }
      ]
    },
    {
      "day": 2,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "items": [
        { "start": "09:00", "end": "11:30", "kind": "sight", "name": "派克市場（Pike Place Market）與星巴克一號店", "lat": 47.6097, "lng": -122.3422, "cost": 0, "currency": "USD", "walk_km": 2.0, "wikivoyage": "Seattle/Downtown", "note": "交通：飯店步行 3 分鐘。早上去看丟魚秀、口香糖牆；星巴克一號店排隊人潮多，越早越好。 美食推薦：Piroshky Piroshky（俄式餡餅）、Beecher's Handmade Cheese（看現場做起司，招牌起司通心粉）、Daily Dozen Doughnut（現炸小甜甜圈）、Le Panier（法式麵包店）。" },
        { "start": "11:45", "end": "12:45", "kind": "food", "name": "午餐：派克市場周邊海鮮巧達湯", "lat": 47.6094, "lng": -122.3417, "cost": 25, "currency": "USD", "walk_km": 0.3, "note": "交通：市場內步行 2 分鐘。 美食推薦：Pike Place Chowder（排隊名店，濃湯配酸種麵包碗）；想坐下來吃可選 Matt's in the Market（市場樓上，看得到招牌時鐘，建議訂位）。" },
        { "start": "13:15", "end": "13:25", "kind": "transit", "name": "單軌電車：Westlake Center → 西雅圖中心", "lat": 47.6215, "lng": -122.3500, "cost": 4, "currency": "USD", "walk_km": 0.6, "note": "從派克市場步行約 8 分鐘到 Westlake Center 3 樓月台，約 10 分鐘一班。2025 年起單程 US$4；2026 年起用 ORCA 卡不再有轉乘優惠。" },
        { "start": "13:40", "end": "15:30", "kind": "sight", "name": "奇胡利玻璃花園美術館（Chihuly Garden and Glass）", "lat": 47.6206, "lng": -122.3505, "cost": 35, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Seattle/Queen Anne", "note": "交通：單軌電車站步行 2 分鐘。可買太空針塔＋奇胡利的套票（2026 年底查詢約 US$74，含 IMAX），比分開買便宜。" },
        { "start": "15:45", "end": "17:30", "kind": "sight", "name": "太空針塔（Space Needle）看夕陽與夜景", "lat": 47.6205, "lng": -122.3493, "cost": 40, "currency": "USD", "walk_km": 0.5, "wikivoyage": "Seattle/Queen Anne", "note": "交通：就在奇胡利隔壁，步行 1 分鐘。日落約 16:50；陰雨天能見度差，可依天氣改到其他天。回飯店搭單軌電車回 Westlake。 美食推薦：晚餐可在西雅圖中心的 Armory 美食廣場簡單吃。" }
      ]
    },
    {
      "day": 3,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "items": [
        { "start": "10:00", "end": "11:15", "kind": "sight", "name": "先鋒廣場地下城導覽（Underground Tour）", "lat": 47.6022, "lng": -122.3341, "cost": 35, "currency": "USD", "walk_km": 1.5, "wikivoyage": "Seattle/Pioneer Square", "note": "交通：飯店沿 1st Ave 步行約 15 分鐘（1.1 公里）。西雅圖最老的街區，下雨天也適合。導覽有固定場次，建議先上網訂。" },
        { "start": "11:45", "end": "13:00", "kind": "food", "name": "午餐：國際區（中國城）", "lat": 47.5980, "lng": -122.3260, "cost": 20, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Seattle/Chinatown-International District", "note": "交通：步行約 12 分鐘（0.8 公里），或搭 First Hill 路面電車。可順便逛宇和島屋（Uwajimaya）亞洲超市。 美食推薦：Dough Zone（小籠包、煎包）、Kau Kau（港式燒臘，公休日各來源不一，今天週日有開）。Maneki（西雅圖最老的日本料理店）只賣晚餐、週一公休、要用簡訊訂位，午餐吃不到，想吃可改成今晚的晚餐。" },
        { "start": "13:30", "end": "14:45", "kind": "sight", "name": "弗萊藝術博物館（Frye Art Museum）", "lat": 47.6073, "lng": -122.3254, "cost": 0, "currency": "USD", "walk_km": 1.5, "wikivoyage": "Seattle/First Hill", "note": "https://www.google.com/maps/search/?api=1&query=Frye%20Art%20Museum%20Seattle 交通：從國際區往東北上坡步行約 15 分鐘（約 1 公里），或搭 First Hill 路面電車。週三到週日 11:00–17:00 開放（週四到 20:00），週一、週二休館，永遠免費；館內咖啡廳週三到週日 11:00–16:00。今天週日有開。" },
        { "start": "15:15", "end": "16:30", "kind": "sight", "name": "史密斯塔觀景台（Smith Tower Observatory）", "lat": 47.6020, "lng": -122.3318, "cost": 25, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Seattle/Pioneer Square", "note": "https://www.google.com/maps/search/?api=1&query=Smith%20Tower%20Seattle 交通：從弗萊藝術博物館往西下坡步行約 12 分鐘（約 0.8 公里）。1914 年建的老摩天樓，搭保留下來的手動操作老電梯上樓，最後要爬 3 層樓梯到觀景台。週日 12:00 開門，關門時間各來源不一（20:00 或 22:00），最後入場是關門前 1 小時。票價各售票網站約 US$22–25，官網查不到；週一到週四偶有 US$10 促銷，不確定 1 月還有沒有。日落約 16:55，在觀景台看夕陽。" },
        { "start": "16:45", "end": "17:20", "kind": "transit", "name": "公車：先鋒廣場 → 凱瑞公園", "lat": 47.6295, "lng": -122.3599, "cost": 3, "currency": "USD", "walk_km": 0.5, "note": "從史密斯塔步行 5 分鐘到 3rd Ave，搭公車 2 路或 13 路往 Queen Anne，在 Queen Anne Ave 附近下車。" },
        { "start": "17:30", "end": "18:15", "kind": "sight", "name": "凱瑞公園（Kerry Park）夜景", "lat": 47.6295, "lng": -122.3599, "cost": 0, "currency": "USD", "walk_km": 2.0, "wikivoyage": "Seattle/Queen Anne", "note": "交通：公車下車後步行約 5 分鐘。經典明信片角度：太空針塔＋市中心天際線。回程搭公車 2 路／13 路回市中心。 美食推薦：Toulouse Petit（下皇后安妮區的紐奧良菜，晚餐熱門，營業時間各來源不一，出發前再確認）。" }
      ]
    },
    {
      "day": 4,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "items": [
        { "start": "09:00", "end": "09:40", "kind": "transit", "name": "公車 124 路：市中心 → 航空博物館", "lat": 47.5180, "lng": -122.2964, "cost": 3, "currency": "USD", "walk_km": 0.5, "note": "在 3rd Ave 上車，博物館門口下車。" },
        { "start": "10:00", "end": "12:45", "kind": "sight", "name": "航空博物館（The Museum of Flight）", "lat": 47.5180, "lng": -122.2964, "cost": 30, "currency": "USD", "walk_km": 2.5, "wikivoyage": "Seattle/South", "note": "交通：公車站即到。可登上協和號、空軍一號、波音 747 原型機。午餐在館內咖啡廳解決（另估 US$20，已含在下一段交通費用裡）。 美食推薦：館內 Wings Café。" },
        { "start": "13:00", "end": "14:15", "kind": "transit", "name": "公車＋輕軌：航空博物館 → 華盛頓大學站", "lat": 47.6498, "lng": -122.3038, "cost": 23, "currency": "USD", "walk_km": 0.6, "note": "公車 124 路回市中心，在 Westlake／Pioneer Square 轉輕軌 1 Line 到 University of Washington 站。費用含館內午餐 US$20。" },
        { "start": "14:30", "end": "15:20", "kind": "sight", "name": "華盛頓大學（UW）與蘇薩羅圖書館", "lat": 47.6557, "lng": -122.3080, "cost": 0, "currency": "USD", "walk_km": 2.0, "wikivoyage": "Seattle/University District", "note": "交通：輕軌站步行約 10 分鐘上坡進校園。閱覽室被稱為「哈利波特圖書館」，安靜參觀。" },
        { "start": "15:25", "end": "15:45", "kind": "transit", "name": "叫車：華盛頓大學 → 弗里蒙特", "lat": 47.6510, "lng": -122.3473, "cost": 15, "currency": "USD", "walk_km": 0.3, "note": "從圖書館走到校園邊的上下車點叫車，車程約 15 分鐘。公車 31／32 路要等車，時間太緊，所以改叫車。" },
        { "start": "15:55", "end": "16:20", "kind": "sight", "name": "弗里蒙特巨魔（Fremont Troll）", "lat": 47.6510, "lng": -122.3473, "cost": 0, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Seattle/Fremont", "note": "交通：叫車下車即到。" },
        { "start": "16:35", "end": "17:30", "kind": "sight", "name": "煤氣廠公園（Gas Works Park）看夕陽", "lat": 47.6456, "lng": -122.3344, "cost": 0, "currency": "USD", "walk_km": 1.5, "wikivoyage": "Seattle/Fremont", "note": "交通：沿 Burke-Gilman 步道步行約 15 分鐘（1.2 公里）。隔著聯合湖看市中心天際線。回程搭公車 62 路回市中心，或叫車。 美食推薦：Fremont Brewing（精釀啤酒，每天 11:00–21:00）。Fremont 的 Paseo（加勒比海烤豬三明治）各來源說法不一，可能週一公休或已歇業，今天週一不建議特地去。" }
      ]
    },
    {
      "day": 5,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "items": [
        { "start": "09:30", "end": "11:30", "kind": "sight", "name": "西雅圖水族館（Seattle Aquarium）", "lat": 47.6076, "lng": -122.3430, "cost": 50, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Seattle/Downtown", "note": "交通：飯店經派克市場的階梯（Pike Street Hillclimb）下到海濱，步行約 8 分鐘。海獺、海豹是招牌。票價依日期浮動，2026 年底查詢約 US$45–50，官網預購可選入場時段。" },
        { "start": "12:15", "end": "12:50", "kind": "transit", "name": "華盛頓州渡輪：西雅圖 52 號碼頭 → 班布里奇島", "lat": 47.6229, "lng": -122.5106, "cost": 11.35, "currency": "USD", "walk_km": 0.8, "wikivoyage": "Bainbridge Island", "note": "從水族館沿海濱步行約 10 分鐘到 Colman Dock（52 號碼頭）。徒步旅客票價是來回票，在西雅圖出發時一次付清（2025 年 10 月調漲後約 US$11.35，2026 年 3 月起刷卡另加 3%），回程不用再付。船上可回看西雅圖天際線，天晴時能看到雷尼爾山。冬季平日時刻表（2026-12-27 到 2027-03-20）去程搭約 12:15 那班；網頁轉出來的時間有重複，出發前再看 WSDOT 原始時刻表。" },
        { "start": "13:05", "end": "14:00", "kind": "food", "name": "午餐：溫斯洛（Winslow）小鎮", "lat": 47.6255, "lng": -122.5180, "cost": 25, "currency": "USD", "walk_km": 0.8, "wikivoyage": "Bainbridge Island", "note": "交通：渡輪碼頭沿步道步行約 10 分鐘上坡到 Winslow Way。 美食推薦：Blackbird Bakery（甜點、咖啡）。" },
        { "start": "14:15", "end": "15:30", "kind": "sight", "name": "班布里奇島美術館（BIMA）與 Winslow Way 散步", "lat": 47.6237, "lng": -122.5130, "cost": 0, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Bainbridge Island", "note": "交通：步行 5 分鐘。美術館免費參觀。" },
        { "start": "15:50", "end": "16:25", "kind": "transit", "name": "華盛頓州渡輪：班布里奇島 → 西雅圖 52 號碼頭", "lat": 47.6023, "lng": -122.3385, "cost": 0, "currency": "USD", "walk_km": 0.5, "note": "美術館步行 5 分鐘回碼頭。回程徒步免費。冬季平日回程搭 15:50 那班（沒有 15:40），約 16:25 到西雅圖；日落約 16:58，船上看夕陽和市中心燈光。" },
        { "start": "16:40", "end": "17:20", "kind": "sight", "name": "西雅圖大摩天輪（Seattle Great Wheel）", "lat": 47.6061, "lng": -122.3425, "cost": 20, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Seattle/Downtown", "note": "交通：從碼頭沿海濱步行約 7 分鐘到 57 號碼頭。坐完沿 Hillclimb 階梯步行 10 分鐘回飯店。 美食推薦：晚餐可去旁邊 56 號碼頭的 Elliott's Oyster House（生蠔、海鮮）。" }
      ]
    },
    {
      "day": 6,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "items": [
        { "start": "08:30", "end": "09:05", "kind": "transit", "name": "輕軌 Link 1 Line：Westlake → Lynnwood City Center", "lat": 47.8155, "lng": -122.2950, "cost": 3, "currency": "USD", "walk_km": 0.5, "note": "往北的終點站。" },
        { "start": "09:15", "end": "09:40", "kind": "transit", "name": "叫車（Uber／Lyft）：Lynnwood → 波音未來飛行中心", "lat": 47.9213, "lng": -122.2885, "cost": 25, "currency": "USD", "walk_km": 0.2, "note": "車程約 20 分鐘，在輕軌站外的上下車區叫車。" },
        { "start": "10:00", "end": "11:00", "kind": "sight", "name": "波音未來飛行中心展館（Boeing Future of Flight）", "lat": 47.9213, "lng": -122.2885, "cost": 14, "currency": "USD", "walk_km": 1.5, "wikivoyage": "Everett", "note": "交通：下車即到。工廠導覽 2027 年 1/4 到 3 月因參觀陽台整修暫停，這次只看展館（照常每天開放，入館約 US$14）：飛機模型、引擎與互動展示，看約 1 小時。館內禁止飲食。" },
        { "start": "11:15", "end": "11:30", "kind": "transit", "name": "叫車：波音未來飛行中心 → 穆基爾蒂奧（Mukilteo）", "lat": 47.9478, "lng": -122.3040, "cost": 15, "currency": "USD", "walk_km": 0.1 },
        { "start": "11:40", "end": "12:40", "kind": "food", "name": "午餐：穆基爾蒂奧海邊海鮮", "lat": 47.9478, "lng": -122.3040, "cost": 25, "currency": "USD", "walk_km": 0.3, "wikivoyage": "Mukilteo", "note": "交通：下車即到，在渡輪碼頭旁。 美食推薦：Ivar's Mukilteo Landing（就在渡輪碼頭旁，靠窗看海，週日到週四 11:00–20:00）。" },
        { "start": "12:55", "end": "13:40", "kind": "sight", "name": "穆基爾蒂奧燈塔公園（Mukilteo Lighthouse Park）", "lat": 47.9488, "lng": -122.3060, "cost": 0, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Mukilteo", "note": "交通：步行 5 分鐘。看海峽、渡輪和遠方的奧林匹克山脈。燈塔內部冬季多半不開放，外觀可拍。" },
        { "start": "13:55", "end": "14:20", "kind": "transit", "name": "叫車：穆基爾蒂奧 → Lynnwood City Center 站", "lat": 47.8155, "lng": -122.2950, "cost": 25, "currency": "USD", "walk_km": 0.2 },
        { "start": "14:30", "end": "15:05", "kind": "transit", "name": "輕軌 Link 1 Line：Lynnwood City Center → Westlake", "lat": 47.6116, "lng": -122.3370, "cost": 3, "currency": "USD", "walk_km": 0.5, "note": "Westlake 站步行 5 分鐘回飯店。 下午可以回飯店休息，為明天開始的自駕做準備。" },
        { "start": "18:00", "end": "19:15", "kind": "food", "name": "晚餐：市中心", "lat": 47.6110, "lng": -122.3380, "cost": 35, "currency": "USD", "walk_km": 0.5, "note": "交通：飯店步行 5 分鐘。明天開始自駕，今晚早點休息。 美食推薦：鼎泰豐（Pacific Place 商場內，2026 年 12 月確認仍營業，想念台灣味時）。" }
      ]
    },
    {
      "day": 7,
      "base": "韋納奇（Wenatchee）",
      "stay": { "name": "韋納奇市中心", "lat": 47.42, "lng": -120.31, "cost": 130, "currency": "USD" },
      "weather_risk": "冬季要翻越 Snoqualmie 山口與 Blewett 山口，可能下雪或結冰，州政府會要求雪胎或雪鍊；出發前查 WSDOT 山口路況。",
      "items": [
        { "start": "09:00", "end": "09:50", "kind": "transit", "name": "自駕：Enterprise 市中心取車 → 史諾夸爾米瀑布", "lat": 47.5417, "lng": -121.8377, "cost": 64, "currency": "USD", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=Enterprise%20Rent-A-Car%201601%203rd%20Ave%20Seattle 租車改在 Enterprise 西雅圖市中心分店（1601 3rd Ave）取車、第 11 天晚上同一家還車，不去機場。從飯店步行約 5 分鐘（約 0.4 公里，白天走沒問題）。分店營業時間官網寫週一到週五 07:30–18:00、週末 07:30–16:00（Kayak 寫週末到 15:00），今天週四 09:00 取車在營業時間內。費用：SUV 每天約 US$32–42（Kayak 快照價，不是 1 月報價）＋損害險（Damage Waiver）每天 US$26.99 起，5 天約 US$295–345，以 US$320 估，每天 US$64，分攤在第 7–11 天的第一段自駕裡；不含稅。押金 US$200 起；櫃檯常加賣保險，要先想好買哪些。車型不保證四驅。要帶國際駕照＋台灣駕照；雷尼爾山、颶風嶺規定車上要帶雪鍊，訂車時用書面問清楚能不能帶、能不能裝。走 I-90 東行約 45 分鐘到瀑布。" },
        { "start": "10:00", "end": "11:15", "kind": "sight", "name": "史諾夸爾米瀑布（Snoqualmie Falls）", "lat": 47.5417, "lng": -121.8377, "cost": 10, "currency": "USD", "walk_km": 1.5, "wikivoyage": "Snoqualmie", "note": "交通：停車場（停車費約 US$10）步行 3 分鐘到上方觀景台；可走步道下到瀑布底部（來回約 1.5 公里，坡陡）。冬季水量大。" },
        { "start": "11:45", "end": "12:45", "kind": "food", "name": "午餐：北本德（North Bend）小鎮餐館", "lat": 47.4958, "lng": -121.7866, "cost": 25, "currency": "USD", "walk_km": 0.3, "wikivoyage": "North Bend (Washington)", "note": "交通：開車約 10 分鐘。影集《雙峰》的拍攝地，可吃招牌櫻桃派。 美食推薦：Twede's Cafe（影集《雙峰》裡的咖啡館，櫻桃派配咖啡）。" },
        { "start": "13:00", "end": "15:15", "kind": "transit", "name": "自駕：北本德 → 萊文沃斯", "lat": 47.5962, "lng": -120.6615, "cost": 40, "currency": "USD", "walk_km": 0.2, "note": "走 I-90 東行過 Snoqualmie 山口，在 Cle Elum 接 US-97 北行過 Blewett 山口，再接 US-2 西行，約 2 小時 15 分鐘。費用為油錢估計。天黑前到，避免夜間開山路。" },
        { "start": "15:30", "end": "18:00", "kind": "sight", "name": "萊文沃斯巴伐利亞小鎮與冬季燈飾", "lat": 47.5962, "lng": -120.6615, "cost": 0, "currency": "USD", "walk_km": 2.0, "wikivoyage": "Leavenworth", "note": "交通：車停在小鎮的公共停車場後步行。仿德國巴伐利亞風格的山中小鎮，雪景加上整鎮的燈飾，天黑後最漂亮。燈飾 2026/11/26–2027/2/28 每天亮（06:00–23:00）。冬季嘉年華（Winter Karneval）的活動只在週末，今天週四沒有。可順便逛胡桃鉗博物館（每天 11:00–17:00，16:30 最後入場）。 美食推薦：Gingerbread Factory（薑餅屋與熱可可；店家頁面寫週二到週四 09:00–16:00，一到小鎮就先去）。" },
        { "start": "18:15", "end": "19:30", "kind": "food", "name": "晚餐：德式香腸與啤酒屋", "lat": 47.5960, "lng": -120.6605, "cost": 40, "currency": "USD", "walk_km": 0.3, "wikivoyage": "Leavenworth", "note": "交通：小鎮內步行 3 分鐘。 美食推薦：以 Andreas Keller 為主（地下室德國餐廳，週四 11:30–20:00，不收訂位、可上官網線上候位）。München Haus（戶外烤德國香腸）和 Rhein Haus（啤酒屋）週四的營業時間各來源不一（München Haus 有寫到 19:00 或 20:00，Rhein Haus 有寫到 19:00 或 22:00），出發前打電話確認。" },
        { "start": "19:45", "end": "20:15", "kind": "transit", "name": "自駕：萊文沃斯 → 韋納奇市中心", "lat": 47.4235, "lng": -120.3100, "cost": 0, "currency": "USD", "walk_km": 0.2, "wikivoyage": "Wenatchee", "note": "走 US-2 東行約 30 分鐘。萊文沃斯是觀光小鎮，住宿貴；韋納奇是附近的城市，市中心住宿約便宜一半。" }
      ]
    },
    {
      "day": 8,
      "base": "塔科馬（Tacoma）",
      "stay": { "name": "塔科馬市中心", "lat": 47.25, "lng": -122.44, "cost": 170, "currency": "USD" },
      "weather_risk": "US-2 經 Stevens 山口回西岸，冬季常下雪，可能要求上雪鍊或暫時封路；出發前查 WSDOT 路況。",
      "items": [
        { "start": "09:00", "end": "09:30", "kind": "transit", "name": "自駕：韋納奇 → 萊文沃斯", "lat": 47.5962, "lng": -120.6615, "cost": 64, "currency": "USD", "walk_km": 0.2, "note": "費用是當天的租車費。走 US-2 西行約 30 分鐘，回程本來就要經過萊文沃斯。 美食推薦：出發前可在韋納奇河邊的 Pybus Public Market（室內市集）吃早餐、買咖啡（每天 08:00 開）。" },
        { "start": "09:45", "end": "10:30", "kind": "sight", "name": "萊文沃斯河濱公園（Waterfront Park）雪景散步", "lat": 47.5955, "lng": -120.6570, "cost": 0, "currency": "USD", "walk_km": 2.0, "wikivoyage": "Leavenworth", "note": "交通：小鎮停車場步行 5 分鐘。沿 Wenatchee 河的步道，早上雪景很安靜。" },
        { "start": "10:45", "end": "11:40", "kind": "transit", "name": "自駕：萊文沃斯 → 史蒂文斯山口（Stevens Pass）", "lat": 47.7448, "lng": -121.0890, "cost": 0, "currency": "USD", "walk_km": 0.2, "note": "走 US-2 西行約 55 分鐘，沿途是 Tumwater 峽谷。" },
        { "start": "11:50", "end": "13:00", "kind": "food", "name": "史蒂文斯山口滑雪場看雪＋午餐", "lat": 47.7448, "lng": -121.0890, "cost": 30, "currency": "USD", "walk_km": 0.5, "wikivoyage": "Stevens Pass", "note": "交通：停滑雪場停車場（冬季可能要預約或付費，出發前查官網）。在山屋吃午餐、看滑雪的人。" },
        { "start": "13:15", "end": "16:15", "kind": "transit", "name": "自駕：史蒂文斯山口 → 塔科馬", "lat": 47.2500, "lng": -122.4400, "cost": 45, "currency": "USD", "walk_km": 0.2, "note": "US-2 西行下山到 Everett 接 I-5 南行，約 2 小時 45 分鐘（傍晚 I-5 經西雅圖會塞車，可改走 I-405）。費用為油錢估計。今晚起住塔科馬兩晚：上雷尼爾山比較近，第 10 天往奧林匹克半島也順路。" },
        { "start": "18:00", "end": "19:15", "kind": "food", "name": "晚餐：塔科馬市中心", "lat": 47.2530, "lng": -122.4400, "cost": 35, "currency": "USD", "walk_km": 0.5, "wikivoyage": "Tacoma", "note": "交通：飯店步行 5 分鐘。 美食推薦：Frisko Freeze（1950 年代的老字號漢堡得來速，2026 年 11 月報導確認照常營業，需開車約 5 分鐘）。" }
      ]
    },
    {
      "day": 9,
      "base": "塔科馬（Tacoma）",
      "stay": { "name": "塔科馬市中心", "lat": 47.25, "lng": -122.44, "cost": 170, "currency": "USD" },
      "weather_risk": "雷尼爾山 Longmire → Paradise 路段冬季每天依路況決定是否開閘，Longmire 閘門每晚關閉；前一天 16:00 後、當天 07:00 後到 NPS 網站或 Alerts 頁查開閘狀態。11/1–5/1 所有車輛（含四驅）都必須攜帶雪鍊。",
      "items": [
        { "start": "07:30", "end": "09:15", "kind": "transit", "name": "自駕：塔科馬 → 雷尼爾山國家公園 Longmire", "lat": 46.7502, "lng": -121.8126, "cost": 94, "currency": "USD", "walk_km": 0.2, "wikivoyage": "Mount Rainier National Park", "note": "費用含當天租車費 US$64。走 WA-7 南行接 WA-706 東行，從 Nisqually 入口進園，約 1 小時 45 分鐘。費用是國家公園單車門票 US$30（7 天有效）。2026 年起美國對非美國居民在 11 座熱門國家公園加收每人 US$100，查到的報導顯示雷尼爾山不在名單內，入園前再確認。" },
        { "start": "09:25", "end": "10:15", "kind": "sight", "name": "Longmire 歷史區與林間步道（Trail of the Shadows）", "lat": 46.7502, "lng": -121.8126, "cost": 0, "currency": "USD", "walk_km": 1.2, "wikivoyage": "Mount Rainier National Park", "note": "交通：停車場步行 2 分鐘。等上山閘門開放的同時，走一圈約 1 公里的平緩步道。這裡可以租雪鞋。 美食推薦：National Park Inn（Longmire 的國家公園旅館附設餐廳，是園區內唯一全年營業的餐廳，冬季營業時間會變動，出發前再確認）。" },
        { "start": "10:30", "end": "10:50", "kind": "transit", "name": "自駕：Longmire → 克莉絲汀瀑布 → 納拉達瀑布", "lat": 46.7686, "lng": -121.7480, "cost": 0, "currency": "USD", "walk_km": 0.2, "note": "往 Paradise 的山路上，先在克莉絲汀瀑布的路邊停 5–10 分鐘，再開到納拉達瀑布停車區。積雪路段慢慢開。" },
        { "start": "11:00", "end": "11:25", "kind": "sight", "name": "克莉絲汀瀑布與納拉達瀑布（路邊觀景）", "lat": 46.7686, "lng": -121.7480, "cost": 0, "currency": "USD", "walk_km": 0.5, "wikivoyage": "Mount Rainier National Park", "note": "https://www.google.com/maps/search/?api=1&query=Narada%20Falls%20Mount%20Rainier https://www.google.com/maps/search/?api=1&query=Christine%20Falls%20Mount%20Rainier 經緯度是估計值。交通：停車區步行即到。座標是納拉達瀑布的位置；克莉絲汀瀑布約在 46.7676, -121.7764（也是估計值），在前一段路上從路邊看。冬季最經典的免費路邊景點，看雪中冰封的瀑布。納拉達的停車區和上方觀景點全年開放，往下的步道冬天積雪危險，只看上方；克莉絲汀從路邊看，不要走下方步道和窄橋，會結冰。費用已含在國家公園門票裡。" },
        { "start": "11:30", "end": "11:45", "kind": "transit", "name": "自駕：納拉達瀑布 → Paradise", "lat": 46.7860, "lng": -121.7353, "cost": 0, "currency": "USD", "walk_km": 0.2, "note": "再往上開約 15 分鐘到 Jackson 遊客中心停車場。" },
        { "start": "11:55", "end": "13:45", "kind": "sight", "name": "Paradise 雪地健行（雪鞋）", "lat": 46.7860, "lng": -121.7353, "cost": 25, "currency": "USD", "walk_km": 3.0, "wikivoyage": "Mount Rainier National Park", "note": "交通：Jackson 遊客中心停車場出發。冬季週末常有巡山員帶的雪鞋健行，名額有限，以 NPS 公告為準。費用為雪鞋租借估計。只走有標示的路線，注意雪崩區告示。" },
        { "start": "14:00", "end": "14:30", "kind": "food", "name": "午餐：Jackson 遊客中心", "lat": 46.7859, "lng": -121.7350, "cost": 20, "currency": "USD", "walk_km": 0.3, "note": "交通：步行 2 分鐘。冬季供餐簡單，建議自備熱飲和點心。" },
        { "start": "14:40", "end": "16:55", "kind": "transit", "name": "自駕：Paradise → 塔科馬", "lat": 47.2500, "lng": -122.4400, "cost": 35, "currency": "USD", "walk_km": 0.2, "note": "原路下山，趁天還亮離開山區；上山閘門 15:00 關、下山 16:00 關，14:40 出發來得及。費用為油錢估計。 美食推薦：下山經過 Ashford 可停 Copper Creek Inn（1954 年起賣黑莓派的老字號，全年營業；冬季週二、週三公休，今天週六有開）。" }
      ]
    },
    {
      "day": 10,
      "base": "安吉利斯港（Port Angeles）",
      "stay": { "name": "安吉利斯港市中心", "lat": 48.12, "lng": -123.43, "cost": 140, "currency": "USD" },
      "weather_risk": "颶風嶺 2026–27 冬季時刻表：週五到週日 09:00–16:00 開放上山（今天週日），閘門最晚可能 12:00 才開，下山要在 17:00 前通過 Heart O' the Hills 入口站；車上必須帶雪鍊。出發前查 NPS 即時路況。備案：封路或閘門很晚才開時，改去麥迪遜瀑布（https://www.google.com/maps/search/?api=1&query=Madison%20Falls%20Port%20Angeles ，經緯度約 48.0648, -123.5742，是估計值）：安吉利斯港沿 US-101 往西約 20 分鐘，Olympic Hot Springs Road 雖然封閉，但瀑布停車場在封閉點之前、2026-12-10 更新的 NPS 路況寫開放；0.1 英里無障礙步道，步行約 10 分鐘，免費。看完接新月湖。",
      "items": [
        { "start": "07:15", "end": "10:20", "kind": "transit", "name": "自駕：塔科馬 → 颶風嶺（Hurricane Ridge）", "lat": 47.9697, "lng": -123.4983, "cost": 124, "currency": "USD", "walk_km": 0.2, "wikivoyage": "Olympic National Park", "note": "費用含當天租車費 US$64。退房後出發。走 WA-16 過塔科馬海峽大橋 → WA-3 → 胡德運河浮橋（WA-104）→ US-101 西行到安吉利斯港，約 2 小時 30 分鐘，再上山約 30 分鐘（28 公里山路）。不用搭渡輪。費用含國家公園單車門票 US$30 和油錢；2026 年起非美國居民在 11 座熱門國家公園要多付每人 US$100，各報導對奧林匹克國家公園是否在名單內說法不一，入園前到 NPS 官網確認。" },
        { "start": "10:30", "end": "12:30", "kind": "sight", "name": "颶風嶺雪景與觀景步道", "lat": 47.9697, "lng": -123.4983, "cost": 0, "currency": "USD", "walk_km": 2.5, "wikivoyage": "Olympic National Park", "note": "交通：遊客中心停車場出發。海拔約 1,600 公尺，天晴時可看到整排奧林匹克山脈和冰川，北邊是海峽對岸的加拿大。2026–27 年冬季時刻表為週五到週日 09:00–16:00 開放上山，閘門最晚可能 12:00 才開，開得晚就先去當天備案的麥迪遜瀑布。原本的山屋 2023 年燒毀，NPS 2026-27 冬季頁面寫明：山上不出租雪鞋和滑雪用具，也沒有室內取暖區、餐飲和飲水，自備熱飲、點心和水。這次不穿雪鞋，只走遊客中心附近已踩實的步道和觀景區。想穿雪鞋的話，要先在山下租好；週末 13:30 有巡山員帶的雪鞋導覽，要在 13:00 前報名（封路時取消），參加的話下山和新月湖都要往後延。" },
        { "start": "12:40", "end": "13:20", "kind": "transit", "name": "自駕：颶風嶺 → 安吉利斯港市中心", "lat": 48.1181, "lng": -123.4307, "cost": 0, "currency": "USD", "walk_km": 0.2, "note": "下山約 35 分鐘，彎道多、注意結冰。" },
        { "start": "13:35", "end": "14:30", "kind": "food", "name": "午餐：安吉利斯港市中心", "lat": 48.1185, "lng": -123.4310, "cost": 25, "currency": "USD", "walk_km": 0.5, "wikivoyage": "Port Angeles", "note": "交通：停車後步行 2 分鐘。順便到超市買明天的野餐午餐和零食（明天整天在雨林和海邊，沒什麼餐廳）。 美食推薦：Next Door Gastropub（漢堡、在地啤酒，網路評價高）。" },
        { "start": "14:45", "end": "15:20", "kind": "transit", "name": "自駕：安吉利斯港 → 新月湖 Storm King 遊客站", "lat": 48.0590, "lng": -123.7890, "cost": 0, "currency": "USD", "walk_km": 0.2, "note": "走 US-101 西行約 30 分鐘，沿新月湖南岸。" },
        { "start": "15:30", "end": "16:40", "kind": "sight", "name": "新月湖（Lake Crescent）與瑪麗米爾瀑布步道", "lat": 48.0590, "lng": -123.7890, "cost": 0, "currency": "USD", "walk_km": 3.0, "wikivoyage": "Olympic National Park", "note": "交通：停車場出發。湖水因為缺乏養分而特別清澈；步道穿過老苔蘚林到 27 公尺高的瀑布，來回約 2.9 公里、坡度平緩。趁天還亮走完。" },
        { "start": "16:50", "end": "17:30", "kind": "transit", "name": "自駕：新月湖 → 安吉利斯港市中心", "lat": 48.1181, "lng": -123.4307, "cost": 0, "currency": "USD", "walk_km": 0.2, "note": "原路回去，約 30 分鐘。" },
        { "start": "18:30", "end": "19:30", "kind": "food", "name": "晚餐：安吉利斯港海濱", "lat": 48.1205, "lng": -123.4335, "cost": 35, "currency": "USD", "walk_km": 0.5, "wikivoyage": "Port Angeles", "note": "交通：飯店步行約 5 分鐘。當地的鄧傑內斯黃金蟹是名產。 美食推薦：Bella Italia（《暮光之城》書中出現的義大利餐廳，有黃金蟹料理；週日有沒有開各來源不一，出發前再確認）。備案：午餐那家 Next Door Gastropub 週日營業到 21:00。" }
      ]
    },
    {
      "day": 11,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "weather_risk": "今天開車約 7 小時，回西雅圖那 4 小時從 16:05 開到 20:05，大半是天黑後的雨夜（日落約 17:05），途中加油站少，從安吉利斯港出發前先加滿油。",
      "items": [
        { "start": "08:00", "end": "10:00", "kind": "transit", "name": "自駕：安吉利斯港 → 霍河雨林遊客中心", "lat": 47.8606, "lng": -123.9348, "cost": 94, "currency": "USD", "walk_km": 0.2, "wikivoyage": "Olympic National Park", "note": "費用含當天租車費 US$64。走 US-101 西行經新月湖、福克斯（Forks），再轉 Upper Hoh Road 東行，約 2 小時。費用為油錢估計，國家公園門票昨天買的 7 天內有效。" },
        { "start": "10:15", "end": "12:00", "kind": "sight", "name": "霍河雨林（Hoh Rain Forest）苔蘚廳步道", "lat": 47.8606, "lng": -123.9348, "cost": 0, "currency": "USD", "walk_km": 3.0, "wikivoyage": "Olympic National Park", "note": "交通：遊客中心旁就是步道口。美國本土少見的溫帶雨林，樹上掛滿苔蘚。遊客中心冬季可能只在週五到週日開放，今天週一可能沒開，但步道照常可走，廁所和飲水要先準備好。走 Hall of Mosses（1.3 公里）加 Spruce Nature Trail（1.9 公里）兩條環線。冬天是雨林最濕、最綠的時候，穿防水外套。" },
        { "start": "12:15", "end": "12:45", "kind": "food", "name": "野餐午餐：霍河雨林遊客中心", "lat": 47.8605, "lng": -123.9345, "cost": 15, "currency": "USD", "walk_km": 0.1, "note": "交通：步行 1 分鐘。吃昨天在安吉利斯港買的食物。" },
        { "start": "12:55", "end": "13:40", "kind": "transit", "name": "自駕：霍河雨林 → 紅寶石海灘", "lat": 47.7106, "lng": -124.4146, "cost": 0, "currency": "USD", "walk_km": 0.2, "note": "回 US-101 南行，約 45 分鐘。" },
        { "start": "13:50", "end": "14:50", "kind": "sight", "name": "紅寶石海灘（Ruby Beach）海蝕柱", "lat": 47.7106, "lng": -124.4146, "cost": 0, "currency": "USD", "walk_km": 1.5, "wikivoyage": "Olympic National Park", "note": "交通：停車場沿短步道下坡約 5 分鐘到海灘。太平洋岸的海蝕柱和漂流木，最經典的奧林匹克海岸景色。退潮時能走得比較遠，出發前查潮汐表；冬季浪大，不要爬上漂流木堆。" },
        { "start": "15:00", "end": "15:15", "kind": "transit", "name": "自駕：紅寶石海灘 → 卡拉洛奇", "lat": 47.6087, "lng": -124.3770, "cost": 0, "currency": "USD", "walk_km": 0.2, "note": "沿 US-101 南行約 10–15 分鐘，本來就在回程路線上。" },
        { "start": "15:25", "end": "15:55", "kind": "sight", "name": "卡拉洛奇生命之樹（Kalaloch Tree of Life）與 4 號海灘", "lat": 47.6087, "lng": -124.3770, "cost": 0, "currency": "USD", "walk_km": 0.8, "wikivoyage": "Olympic National Park", "note": "https://www.google.com/maps/search/?api=1&query=Tree%20of%20Life%20Kalaloch%20WA 經緯度是估計值。交通：停車後沿步道下到海灘，步行約 5 分鐘。樹根下方的土被溪水沖空，整棵樹懸在崖縫上仍然活著，是奧林匹克海岸的名景。海灘全年開放，但要避開漲潮和冬季風暴，出發前查潮汐表。Kalaloch Lodge 那側的海灘階梯因大潮毀損，冬季關閉，改從 Kalaloch 露營區的步道下海灘。免費。" },
        { "start": "16:05", "end": "20:05", "kind": "transit", "name": "自駕：卡拉洛奇 → Enterprise 市中心還車", "lat": 47.6113, "lng": -122.3393, "cost": 50, "currency": "USD", "walk_km": 0.5, "note": "經緯度是估計值。走 US-101 南行到 Aberdeen，接 US-12 → WA-8 → US-101 → I-5 北行到西雅圖市中心，約 4 小時，到的時候已經天黑很久。中途可在 Aberdeen 或 Olympia 休息、吃晚餐。費用為油錢加還車前加滿油。分店 18:00 就關門，用下班後還車：車停進 1601 3rd Ave 停車場 Level A，鑰匙投進電梯左邊的還車箱；下班後還車會不會多算一天不確定，訂車時先問。還車後步行約 5 分鐘回飯店，晚上避開 3rd Ave 與 Pine St 一帶，從 Stewart St 往下走到 1st Ave 再回飯店。不用再去機場搭接駁巴士和輕軌。" }
      ]
    },
    {
      "day": 12,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "items": [
        { "start": "09:30", "end": "10:00", "kind": "transit", "name": "公車 RapidRide D Line：市中心 → 巴拉德（Ballard）", "lat": 47.6685, "lng": -122.3765, "cost": 3, "currency": "USD", "walk_km": 0.5, "note": "在 3rd Ave 上車，15th Ave NW & NW Market St 下車。" },
        { "start": "10:15", "end": "11:30", "kind": "sight", "name": "巴拉德船閘與魚梯（Ballard Locks）", "lat": 47.6655, "lng": -122.3972, "cost": 0, "currency": "USD", "walk_km": 2.0, "wikivoyage": "Seattle/Ballard", "note": "交通：沿 NW Market St 往西步行約 20 分鐘（1.5 公里），或轉公車 44 路。看船隻升降、地下的鮭魚魚梯觀景窗，旁邊有植物園。免費。" },
        { "start": "11:45", "end": "13:00", "kind": "food", "name": "午餐：巴拉德老街（Ballard Ave）", "lat": 47.6670, "lng": -122.3840, "cost": 25, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Seattle/Ballard", "note": "交通：步行約 13 分鐘（1 公里）。北歐移民街區，有咖啡館、啤酒廠和選物店。 美食推薦：巴拉德最有名的兩家今天午餐都不適合：The Walrus and the Carpenter（生蠔吧名店）通常傍晚才開門，官網查不到今年的營業時間；Un Bien（加勒比海烤豬三明治，2026 年確認仍營業）週一、週二公休。Ballard Ave 上還有很多咖啡館和餐廳可選。" },
        { "start": "13:15", "end": "13:35", "kind": "transit", "name": "叫車：巴拉德 → 發現公園遊客中心", "lat": 47.6573, "lng": -122.4055, "cost": 15, "currency": "USD", "walk_km": 0.1 },
        { "start": "13:45", "end": "16:00", "kind": "sight", "name": "發現公園（Discovery Park）與西角燈塔", "lat": 47.6573, "lng": -122.4055, "cost": 0, "currency": "USD", "walk_km": 5.5, "wikivoyage": "Seattle/Magnolia-Queen Anne", "note": "交通：從遊客中心出發。西雅圖最大的公園，走 Loop Trail 接步道下到海灘與 West Point 燈塔，天晴時能看到雷尼爾山和奧林匹克山脈。下雨路滑，穿防水鞋。" },
        { "start": "16:15", "end": "17:00", "kind": "transit", "name": "公車 33 路：發現公園 → 市中心", "lat": 47.6100, "lng": -122.3400, "cost": 3, "currency": "USD", "walk_km": 0.5, "note": "在公園東側入口附近上車，3rd Ave 下車步行回飯店。" },
        { "start": "18:30", "end": "19:30", "kind": "food", "name": "晚餐：派克市場周邊", "lat": 47.6090, "lng": -122.3415, "cost": 40, "currency": "USD", "walk_km": 0.5, "note": "交通：飯店步行 5 分鐘。 美食推薦：以 The Pink Door 為主（Post Alley 的義大利菜，週二有開，要先訂位）。Lowell's（市場內看海景的老字號海鮮餐廳）晚上營業到幾點查不到，想去先確認。" }
      ]
    },
    {
      "day": 13,
      "base": "西雅圖市中心",
      "stay": { "name": "西雅圖市中心", "lat": 47.61, "lng": -122.33, "cost": 139, "currency": "USD" },
      "items": [
        { "start": "10:00", "end": "11:00", "kind": "sight", "name": "西雅圖中央圖書館（Seattle Central Library）", "lat": 47.6067, "lng": -122.3325, "cost": 0, "currency": "USD", "walk_km": 1.5, "wikivoyage": "Seattle/Downtown", "note": "交通：飯店步行約 12 分鐘（0.8 公里）。庫哈斯設計的玻璃鋼構建築，搭手扶梯上 10 樓閱覽室看天窗。免費。" },
        { "start": "11:15", "end": "13:00", "kind": "sight", "name": "西雅圖藝術博物館（SAM）", "lat": 47.6073, "lng": -122.3381, "cost": 33, "currency": "USD", "walk_km": 1.5, "wikivoyage": "Seattle/Downtown", "note": "交通：沿 University St 往海邊步行約 7 分鐘（0.5 公里）。門口有「錘擊人」大型雕塑。週三到週日開放（週一、週二休館）。" },
        { "start": "13:15", "end": "14:15", "kind": "food", "name": "午餐：第一大道（1st Ave）", "lat": 47.6085, "lng": -122.3400, "cost": 25, "currency": "USD", "walk_km": 0.3, "note": "交通：步行 3 分鐘。 美食推薦：Japonessa（日式壽司融合菜，午餐划算）。" },
        { "start": "14:30", "end": "17:30", "kind": "shop", "name": "購物：Westlake 商圈與派克市場伴手禮", "lat": 47.6120, "lng": -122.3370, "cost": 120, "currency": "USD", "walk_km": 2.0, "wikivoyage": "Seattle/Downtown", "note": "交通：步行約 8 分鐘。Nordstrom 本店、REI、派克市場的煙燻鮭魚與 Beecher's 起司（真空包裝可帶上機，肉類不能帶入台灣）。想買亞洲零食可改搭輕軌到國際區的宇和島屋。今晚整理行李。" }
      ]
    },
    {
      "day": 14,
      "base": "西雅圖市中心",
      "items": [
        { "start": "09:00", "end": "10:15", "kind": "food", "name": "早餐：派克市場＋海濱公園天橋（Overlook Walk）散步", "lat": 47.6088, "lng": -122.3420, "cost": 20, "currency": "USD", "walk_km": 1.2, "note": "https://www.google.com/maps/search/?api=1&query=Overlook%20Walk%20Pier%2062%20Seattle%20Waterfront 交通：飯店步行 3 分鐘到派克市場；吃完從市場往下走就是天橋，一路走到 62 號碼頭看海灣。天橋 2024 年 10 月啟用，每天 07:00–22:00，免費；冬季有沒有施工封閉查不到，出發前看 seattle.gov/waterfront。退房後請飯店寄放行李。 美食推薦：Lowell's（看海景的早餐）、Le Panier（可頌）、Storyville Coffee（市場樓上的咖啡館）。" },
        { "start": "10:45", "end": "12:00", "kind": "sight", "name": "哥倫比亞中心天空觀景台（Sky View Observatory）", "lat": 47.6045, "lng": -122.3307, "cost": 30, "currency": "USD", "walk_km": 1.0, "wikivoyage": "Seattle/Downtown", "note": "交通：從海濱往東上坡步行約 15 分鐘（約 1 公里）。第 73 樓，西雅圖最高的觀景台，門票約 US$25–28，最後再看一次整個城市，天晴時能看到雷尼爾山和奧林匹克山脈。 美食推薦：附近先鋒廣場的 Salumi（義式醃肉三明治，營業時間各來源不一，可能只有週二到週五 11:00–16:00，今天週四可以去，想吃就把午餐改在這裡）。" },
        { "start": "12:15", "end": "12:30", "kind": "transit", "name": "輕軌 Link 1 Line：Pioneer Square → Capitol Hill", "lat": 47.6191, "lng": -122.3205, "cost": 3, "currency": "USD", "walk_km": 0.4, "note": "觀景台步行 3 分鐘到 Pioneer Square 站，直達 Capitol Hill 站。" },
        { "start": "12:45", "end": "13:35", "kind": "food", "name": "午餐：國會山莊（Capitol Hill）", "lat": 47.6185, "lng": -122.3210, "cost": 25, "currency": "USD", "walk_km": 0.3, "wikivoyage": "Seattle/Capitol Hill", "note": "交通：輕軌站出口步行 2 分鐘。年輕人的街區，餐廳、咖啡館多；星巴克臻選烘焙工坊就在附近。 美食推薦：Dick's Drive-In（Broadway 上的西雅圖在地平價漢堡）、Taylor Shellfish（生蠔）、Molly Moon's（冰淇淋）、星巴克臻選烘焙工坊。" },
        { "start": "13:55", "end": "16:30", "kind": "sight", "name": "志願者公園：溫室＋西雅圖亞洲藝術博物館", "lat": 47.6300, "lng": -122.3146, "cost": 0, "currency": "USD", "walk_km": 3.0, "wikivoyage": "Seattle/Capitol Hill", "note": "https://www.google.com/maps/search/?api=1&query=Seattle%20Asian%20Art%20Museum%20Capitol%20Hill%20Seattle 交通：沿 15th Ave E 往北步行約 18 分鐘（1.3 公里），或搭公車 10 路。維多利亞式玻璃溫室裡冬天也開滿花；週二到週日 10:00–16:00 開放（最後售票 15:45），不需預約。今天 2/4 是當月第一個週四，免費入場。 亞洲藝術博物館在同一個公園裡，週三到週日 10:00–17:00，週一、週二休館；每月第一個週四免費，2/4 就是當月第一個週四（2027 年 2 月的官方活動頁還查不到，是用日曆推算的）。先逛溫室（15:45 最後入場），再逛博物館。" },
        { "start": "16:45", "end": "17:15", "kind": "transit", "name": "公車 10 路＋輕軌：志願者公園 → Westlake", "lat": 47.6116, "lng": -122.3370, "cost": 3, "currency": "USD", "walk_km": 0.8, "note": "公車 10 路到 Capitol Hill 站轉輕軌回 Westlake。之後回飯店拿行李、在附近吃晚餐。" },
        { "start": "20:30", "end": "21:15", "kind": "transit", "name": "輕軌 Link 1 Line：Westlake → 西雅圖機場", "lat": 47.4502, "lng": -122.3088, "cost": 3, "currency": "USD", "walk_km": 1.0, "note": "西雅圖飛台北的直飛班機從凌晨 00:05 到下午 16:15 都有，請依實際訂到的班次調整；若訂到下午班，今天下午的行程要刪掉。國際線建議提前 3 小時到機場。回程機票費用已算在第 1 天。抵達台灣是 2/6 清晨（跨越換日線多一天）。 美食推薦：機場航廈內有 Beecher's 起司店，可以最後吃一次起司通心粉（機場整修後位置有變，以機場官網為準）。" }
      ]
    }
  ]
};
