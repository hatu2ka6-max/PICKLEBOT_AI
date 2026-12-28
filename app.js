const A = {
  pb01: './assets/pb01.webp',
  pb02: './assets/pb02.webp',
  image1: './assets/image1.webp',
  image3: './assets/image3.webp',
  image5: './assets/image5.webp',
  image6: './assets/image6.webp',
  image7: './assets/image7.webp',
  image15: './assets/image15.webp',
  image17: './assets/image17.webp',
  image18: './assets/image18.webp',
  side: './assets/side.webp',
  front: './assets/front.webp',
  hopper: './assets/hopper.webp',
};

const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
const money = n => new Intl.NumberFormat('vi-VN').format(n) + ' ₫';
const img = (k, alt, cls = '') => `<img class="${cls}" src="${A[k]}" alt="${alt}" loading="lazy" decoding="async">`;
const btn = (text, mode = 'demo', version = '') => `<button class="btn" data-lead="${mode}" data-version="${version}">${text} ↗</button>`;
const link = (text, route, cls = 'link') => `<a class="${cls}" href="#${route}">${text} →</a>`;
const head = (tag, title, desc) => `<section class="pagehero"><div class="wrap"><div class="crumb"><a href="#home">Trang chủ</a> / ${tag}</div><div class="eyebrow">${tag}</div><h1>${title}</h1><p>${desc}</p></div></section>`;
const sec = (content, cls = '') => `<section class="section ${cls}"><div class="wrap">${content}</div></section>`;
const intro = (tag, title, desc) => `<div class="intro"><div><div class="eyebrow">${tag}</div><h2>${title}</h2></div><p>${desc}</p></div>`;
const cta = () => `<section class="endcta"><div class="wrap"><h2>Trải nghiệm trên sân.<br>Chọn đúng thiết bị.</h2><button class="btn ink" data-lead="demo">Đăng ký trải nghiệm ↗</button></div></section>`;

const products = [
  {
    id: 'PB01',
    name: 'Cơ bản',
    price: 9000000,
    desc: 'Điểm khởi đầu cho nhu cầu tập luyện có kiểm soát, ưu tiên ngân sách đầu tư.',
    features: ['Không màn hình HMI', 'Không cụm xử lý AI', 'Có lựa chọn mua chưa pin'],
    aud: 'Người chơi tập chuyên sâu, cơ sở cần cấu hình tiết kiệm.',
    detail: 'Phiên bản cơ bản tập trung vào phần cứng huấn luyện. Không nên chọn PB01 nếu nhu cầu bắt buộc là màn hình cảm ứng hoặc gọi bóng bằng cử chỉ.',
    pic: 'pb01',
  },
  {
    id: 'PB02',
    name: 'Trung bình',
    price: 12000000,
    desc: 'Dành cho cơ sở cần giao diện thao tác trực quan ngay tại thiết bị.',
    features: ['Có màn hình HMI', 'Không cụm NVIDIA Jetson', 'Không điều khiển cử chỉ AI'],
    aud: 'Huấn luyện viên và trung tâm cần thao tác thuận tiện trên máy.',
    detail: 'Màn hình HMI bổ sung phương thức tương tác trực tiếp. Cấu hình này không có bộ xử lý AI và không hỗ trợ gọi bóng bằng cử chỉ.',
    pic: 'pb02',
  },
  {
    id: 'PB03',
    name: 'Cao cấp · AI',
    price: 30000000,
    desc: 'Cấu hình đầy đủ với thị giác máy tính, điều khiển bằng cử chỉ và màn hình cảm ứng.',
    features: ['NVIDIA Jetson Orin Nano', 'Camera và màn hình HMI', 'AI điều khiển bằng cử chỉ tay'],
    aud: 'Học viện, CLB và HLV cần trải nghiệm huấn luyện công nghệ cao.',
    detail: 'PB03 là cấu hình nguyên mẫu đầy đủ trong hồ sơ dự án: ba chế độ vận hành, hệ bánh Mecanum, Web App nội bộ và nhận diện cử chỉ xử lý tại chỗ.',
    pic: 'image1',
  },
];

const cards = () => `<div class="grid3">${products.map((p, i) => `<article class="product"><div class="producthead"><div class="index">PICKLEBOT / SERIES 0${i + 1}</div><div class="code">${p.id}</div></div><a class="modelphoto" href="#${p.id.toLowerCase()}">${img(i === 2 ? 'front' : p.pic, 'Xem chi tiết PICKLEBOT ' + p.id)}</a><div class="productbody"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${i === 0 ? 'Từ ' : ''}${money(i === 0 ? 8000000 : p.price)}</div><small>Giá dự kiến ${i === 0 ? 'chưa pin' : 'có pin'}</small><ul class="features">${p.features.map(x => `<li>${x}</li>`).join('')}</ul><div class="actions">${link('Chi tiết phiên bản', p.id.toLowerCase())}<button class="btn small out" data-lead="quote" data-version="${p.id}">Tư vấn</button></div></div></article>`).join('')}</div>`;

const compare = () => `<div class="compare"><table><thead><tr><th>Đặc điểm cấu hình</th><th>PB01</th><th>PB02</th><th>PB03</th></tr></thead><tbody>${[
  ['Giá dự kiến có pin', '9 triệu', '12 triệu', '30 triệu'],
  ['Lựa chọn chưa pin', '8 triệu', 'Chưa công bố', 'Chưa công bố'],
  ['Màn hình HMI', 'Không', 'Có', 'Có'],
  ['NVIDIA Jetson Orin Nano', 'Không', 'Không', 'Có'],
  ['AI nhận diện cử chỉ', 'Không', 'Không', 'Có'],
  ['Camera AI', 'Không', 'Không', 'Có'],
  ['Đối tượng ưu tiên', 'Ngân sách tối ưu', 'Cần thao tác HMI', 'Cần điều khiển AI'],
].map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}<tr><td>Khám phá</td>${products.map(p => `<td>${link(p.id, p.id.toLowerCase())}</td>`).join('')}</tr></tbody></table></div><p class="note">Bảng phân cấp theo hồ sơ dự án, Bảng 1.0. Thông số vận hành của nguyên mẫu PB03 không tự động áp dụng cho PB01/PB02.</p>`;

const specs = () => `<div class="specgrid">${[
  ['≈24 kg', 'Khối lượng thiết kế'],
  ['≈28,3 km/h', 'Tốc độ phóng tối đa theo thiết kế'],
  ['2,5 / 5 / 7 giây', 'Nhịp cấp bóng'],
  ['360°', 'Khả năng xoay tại chỗ'],
  ['24 V · 20 Ah', 'Pin Lithium theo thiết kế'],
  ['≈30°', 'Góc nâng tối đa'],
  ['3 mm', 'Độ dày khung nhôm'],
  ['4 × Ø97 mm', 'Bánh Mecanum'],
  ['300 W', 'Công suất cụm động cơ bắn bóng'],
  ['13,3 inch', 'Màn hình nguyên mẫu PB03'],
  ['Topspin / Backspin', 'Hai hướng tạo xoáy'],
  ['1,5–2 giờ', 'Thời lượng vận hành báo cáo'],
].map(x => `<div class="spec"><strong>${x[0]}</strong><span>${x[1]}</span></div>`).join('')}</div><p class="note">Thông số tham chiếu của nguyên mẫu PB03 theo Phụ lục 1. Sức chứa bóng chưa hiển thị do số liệu chưa thống nhất; thời lượng pin cần kiểm chứng theo tải thực tế. Không phải cam kết hiệu suất thương mại.</p>`;

const drills = [
  { tag: 'Cơ bản · Kitchen', title: 'Kiểm soát bóng gần lưới.', body: 'Luyện Dink và Roll Volley, xây dựng cảm giác bóng mềm, giữ nhịp trao đổi và kiểm soát hướng đánh ở vùng gần lưới.', goal: 'Kiểm soát mặt vợt và điểm tiếp xúc.', plan: 'Gợi ý: bắt đầu bằng Dink chậm; chuyển sang Roll Volley khi ổn định.', zone: 0 },
  { tag: 'Cơ bản · Mid-court', title: 'Làm chủ vùng chuyển tiếp.', body: 'Luyện Reset để xử lý bóng từ giữa sân, giảm lực phản hồi và đưa bóng về vùng an toàn.', goal: 'Giữ thăng bằng, hấp thụ lực và chuẩn bị bước tiếp theo.', plan: 'Gợi ý: luyện Reset tại vị trí cố định trước khi kết hợp di chuyển.', zone: 1 },
  { tag: 'Cơ bản · Baseline', title: 'Chủ động từ cuối sân.', body: 'Luyện Drive nhằm cải thiện nhịp chân, khả năng phát lực và độ chính xác khi đánh từ cuối sân.', goal: 'Duy trì điểm tiếp xúc ổn định và điều hướng bóng.', plan: 'Gợi ý: luyện Drive với nhịp chậm, tăng dần nhịp theo khả năng.', zone: 2 },
  { tag: 'Nâng cao · Phản xạ', title: 'Bắt nhịp tình huống thực chiến.', body: 'Nguyên mẫu PB03 thay đổi thông số ngẫu nhiên sau mỗi 4 giây, giúp người chơi phản ứng với sự biến thiên hướng, tốc độ và xoáy.', goal: 'Rèn khả năng quan sát và điều chỉnh vị trí.', plan: 'Gợi ý: chỉ tăng độ khó khi người tập đã quen vùng an toàn.', zone: -1 },
  { tag: 'AI · Chỉ PB03', title: 'Gọi bóng bằng cử chỉ.', body: 'Camera và bộ xử lý tại máy nhận diện lệnh tay để lựa chọn vùng bóng. Cử chỉ đan chéo tay gửi yêu cầu dừng bắn.', goal: 'Tương tác rảnh tay với thiết bị.', plan: 'Gợi ý: thực hành nhận diện cử chỉ trong điều kiện ánh sáng và khoảng cách phù hợp.', zone: -1 },
];

const court = () => `<div class="courtbox"><svg viewBox="0 0 520 315" role="img" aria-label="Sơ đồ sân, lựa chọn vùng tập"><rect x="18" y="18" width="484" height="279" rx="4" fill="#123d43"/><rect x="36" y="38" width="448" height="239" fill="#31666b" stroke="#d7ede6" stroke-width="2"/><rect x="36" y="38" width="224" height="239" fill="#22535a"/><rect class="courtzone" data-drill="0" x="263" y="38" width="64" height="239" fill="#7da476"/><rect class="courtzone" data-drill="1" x="327" y="38" width="78" height="239" fill="#387d7e"/><rect class="courtzone" data-drill="2" x="405" y="38" width="79" height="239" fill="#29616a"/><path d="M36 157.5H484 M194 38V277 M327 38V277 M405 38V277" stroke="#d7ede6" stroke-width="2" fill="none" pointer-events="none"/><path d="M260 25V290" stroke="#fff" stroke-width="5" stroke-dasharray="5 4"/><g fill="#fff" font-size="10" font-weight="bold" text-anchor="middle" pointer-events="none"><text x="295" y="65">KITCHEN</text><text x="366" y="65">MID</text><text x="445" y="65">BASELINE</text><text x="90" y="65">MÁY</text></g><rect x="78" y="139" width="30" height="36" rx="5" fill="#e8ede8"/><circle cx="83" cy="179" r="5" fill="#12212c"/><circle cx="104" cy="179" r="5" fill="#12212c"/><path id="ballpath" d="M108 157 Q180 65 295 157" stroke="#f6d64a" stroke-width="3" stroke-dasharray="7 7" fill="none"/><circle id="ballpoint" cx="295" cy="157" r="8" fill="#eaff4b" stroke="#fff" stroke-width="2"/></svg><div style="font-size:11px;color:#d1e1e0">Sơ đồ tương tác minh họa vùng mục tiêu · không theo tỷ lệ thi đấu</div></div>`;
const trainer = () => `<div class="grid2"><div>${court()}<div class="tabs" role="group" aria-label="Chọn bài tập">${['Kitchen', 'Mid-court', 'Baseline', 'Nâng cao', 'AI'].map((x, i) => `<button class="tab ${i === 0 ? 'active' : ''}" data-drill="${i}" aria-pressed="${i === 0}">${x}</button>`).join('')}</div></div><div class="trainingdetail" id="trainingdetail"></div></div>`;

const techs = [
  ['AI tại thiết bị', 'image17', 'Nhận diện tư thế và cử chỉ trên Jetson Orin Nano; không cần Internet khi vận hành AI.', 'Riêng PB03'],
  ['Chuyển động đa hướng', 'image7', 'Hệ bốn bánh Mecanum dẫn động độc lập, cho phép xoay tại chỗ và lia góc.', 'Cơ khí'],
  ['Điều khiển kép', 'image18', 'Web App qua Wi-Fi nội bộ; HMI trực tiếp tùy phiên bản.', 'Giao diện'],
  ['Cơ cấu tạo xoáy', 'image5', 'Hai bánh đà ma sát PU điều chỉnh lệch tốc để tạo Topspin và Backspin.', 'Truyền động'],
];
const techcards = () => `<div class="techgrid">${techs.map((t, i) => `<article class="techcard">${img(t[1], t[0])}<div><span class="tag">0${i + 1} / ${t[3]}</span><h3>${t[0]}</h3><p>${t[2]}</p></div></article>`).join('')}</div>`;

const cases = () => `<div class="grid3">${[
  ['01', 'Học viện & CLB', 'Tổ chức bài tập có cấu trúc, duy trì nhịp cấp bóng, tăng thời gian HLV quan sát học viên.'],
  ['02', 'Huấn luyện viên', 'Giảm thao tác phát bóng lặp lại, chủ động chọn nội dung luyện tập phù hợp với trình độ.'],
  ['03', 'Người chơi chuyên sâu', 'Tập chủ động khi có sân và điều kiện bảo quản thiết bị, không phụ thuộc hoàn toàn vào bạn tập.'],
].map(x => `<article class="case"><span class="tag">${x[0]} / Ứng dụng</span><h3>${x[1]}</h3><p>${x[2]}</p>${link('Tìm hiểu giải pháp', 'business')}</article>`).join('')}</div>`;

const tests = () => `<div class="grid3"><div class="panel"><span class="num">&gt;90%</span><h3>Nhận diện cử chỉ</h3><p>Kết quả nhóm báo cáo trong điều kiện đủ ánh sáng, khoảng cách 3–5 m, trên nguyên mẫu PB03.</p></div><div class="panel"><span class="num">15 phút</span><h3>Phiên thử cấp bóng</h3><p>Hồ sơ ghi nhận không kẹt bóng trong các phiên test liên tục 15 phút.</p></div><div class="panel"><span class="num">3 vùng</span><h3>Điểm rơi mục tiêu</h3><p>Kitchen, Mid-court và Baseline được kiểm thử trên sân thực tế.</p></div></div><p class="note">Minh chứng do đội dự án báo cáo; chưa phải kiểm định độc lập hoặc bảo đảm hiệu suất ở mọi điều kiện.</p>`;

const faqs = [
  ['Phiên bản nào có AI?', 'Chỉ PB03 có Jetson Orin Nano và camera để nhận diện cử chỉ. PB01/PB02 không có AI cử chỉ.'],
  ['Tôi có cần Internet để điều khiển?', 'Web App điều khiển thiết bị dùng Wi-Fi nội bộ do máy phát; AI của PB03 xử lý tại thiết bị. Website bạn đang xem là website giới thiệu, không điều khiển máy.'],
  ['Có thể đặt mua ngay không?', 'Giá hiển thị là giá dự kiến theo hồ sơ dự án. Bản demo không nhận thanh toán, không xác nhận đơn hàng.'],
  ['Máy có sử dụng ngoài trời mưa được không?', 'Chưa công bố chuẩn chống nước. Không vận hành dưới mưa hoặc khi bề mặt ẩm ướt nếu chưa được hướng dẫn an toàn.'],
  ['Sức chứa bóng là bao nhiêu?', 'Hồ sơ tóm tắt và bảng kỹ thuật chưa thống nhất. Cần xác nhận cấu hình và sức chứa trước khi công bố chính thức.'],
  ['Có gói bảo trì không?', 'PB04 được dự kiến ở mức 2 triệu đồng/năm, gồm bảo trì và cập nhật phù hợp phiên bản. Điều kiện cụ thể cần xác nhận.'],
  ['Có phải tất cả phiên bản đều có ba chế độ?', 'Ba chế độ được mô tả cho cấu hình đầy đủ PB03. AI cử chỉ chỉ có trên PB03; các chức năng khác cần xác nhận theo cấu hình thương mại.'],
  ['Có thể dùng máy cho lớp đông học viên không?', 'Thiết bị hướng tới cơ sở có lớp định kỳ. Cần bố trí khu vực an toàn, phân luồng học viên và thử nghiệm dưới giám sát của HLV.'],
  ['Máy có ghi lại lịch sử tập luyện không?', 'Hồ sơ xác định tính năng theo dõi lịch sử và cá nhân hóa là định hướng phát triển, chưa phải chức năng hiện tại.'],
];
const faq = (n = faqs.length) => `<div class="faq" id="faq">${faqs.slice(0, n).map(x => `<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div>`;

const home = () => `<section class="hero"><img class="heroimage" src="${A.image1}" alt="Ba góc ảnh nguyên mẫu PICKLEBOT AI PB03 trên sân" fetchpriority="high"><div class="wrap"><div class="eyebrow">TRAINING ENGINEERED / PICKLEBOT SERIES</div><h1>Làm chủ<br>từng <em>đường bóng.</em></h1><p>Máy huấn luyện Pickleball đa chế độ, được phát triển để người chơi tập chủ động và huấn luyện viên tập trung vào kỹ thuật.</p><div class="actions">${btn('Trải nghiệm trên sân')}<a class="btn out" href="#products">Khám phá dòng máy →</a></div></div><div class="herofoot"><span class="dot"></span> ẢNH NGUYÊN MẪU THỰC TẾ / PB03</div></section><div class="stats">${[
  ['03', 'Chế độ trên cấu hình PB03'],
  ['2,5 s', 'Nhịp cấp bóng nhanh nhất'],
  ['360°', 'Xoay tại chỗ bằng Mecanum'],
  ['8 triệu', 'Giá dự kiến từ PB01 chưa pin'],
].map(x => `<div class="stat"><strong>${x[0]}</strong><span>${x[1]}</span></div>`).join('')}</div>${sec(intro('01 / Dòng sản phẩm', 'Ba cấu hình.<br>Một hệ thống tập luyện.', 'Từ cấu hình cơ bản đến điều khiển bằng cử chỉ AI. Chọn thiết bị theo nhu cầu đào tạo, ngân sách và phương thức vận hành.') + cards() + `<div class="actions">${link('So sánh toàn bộ cấu hình', 'compare')}</div>`)}<section class="featureband dark">${img('image17', 'Giao diện nhận diện cử chỉ trên sân thử nghiệm', 'photo')}<div class="featurecopy"><div class="eyebrow">02 / ON-DEVICE AI · PB03</div><h2>Ra lệnh bằng tay.<br>Không cần cầm điều khiển.</h2><p>Hệ thống nhận diện cử chỉ xử lý ngay trên NVIDIA Jetson Orin Nano. Người tập có thể gọi bóng theo vùng mục tiêu hoặc gửi lệnh dừng bắn bằng cử chỉ.</p><div class="actions">${link('Khám phá công nghệ AI', 'technology')}</div></div></section>${sec(intro('03 / Training lab', 'Một sân. Nhiều bài tập.', 'Khám phá từng khu vực và chế độ để xây dựng buổi tập có mục tiêu rõ ràng. Sơ đồ bên dưới là trải nghiệm minh họa, không điều khiển máy.') + trainer() + `<div class="actions">${link('Mở trung tâm bài tập', 'training')}</div>`, 'white')}${sec(intro('04 / Kỹ thuật', 'Công nghệ có mục đích.', 'Kết cấu cơ khí, khả năng di chuyển và điều khiển được xây dựng để phục vụ trực tiếp quá trình huấn luyện.') + techcards() + `<div class="actions">${link('Tìm hiểu chi tiết công nghệ', 'technology')}</div>`)}${sec(intro('05 / Đối tác huấn luyện', 'Đầu tư cho chất lượng buổi tập.', 'PICKLEBOT AI ưu tiên học viện, trung tâm đào tạo, CLB và huấn luyện viên có hoạt động giảng dạy thường xuyên.') + cases(), 'white')}${sec(intro('06 / Minh chứng', 'Từ nguyên mẫu đến sân tập.', 'Những kết quả dưới đây được trích từ hồ sơ kiểm thử của đội dự án, không phải số liệu quảng cáo do website tạo ra.') + tests() + `<div class="actions">${link('Xem hành trình phát triển', 'about')}</div>`)}${sec(intro('07 / Hỗ trợ', 'Hiểu rõ trước khi lựa chọn.', 'Thông tin về phiên bản, phương thức điều khiển và chính sách dự kiến.') + faq(4) + `<div class="actions">${link('Xem tất cả câu hỏi', 'support')}</div>`, 'white')}${cta()}`;

const productpage = () => head('Dòng sản phẩm', 'Chọn cấu hình phù hợp.', 'Ba phiên bản được phân cấp theo phần cứng, màn hình và khả năng AI; giá dự kiến từ hồ sơ dự án tháng 11/2026.') + sec(cards() + `<div class="actions">${link('So sánh chi tiết', 'compare')}</div>`) + sec(intro('Cấu hình', 'Khác biệt rõ ràng.', 'AI nhận diện cử chỉ chỉ có trên PB03. Không đánh đồng tính năng nguyên mẫu với tất cả phiên bản.') + compare(), 'white') + sec(intro('Dịch vụ', 'Đồng hành sau bàn giao.', 'Gói PB04 bảo trì và cập nhật phù hợp phiên bản, dự kiến 2 triệu đồng/năm.') + link('Tìm hiểu dịch vụ', 'service')) + cta();

const productdetail = p => head(p.id, `${p.id} — ${p.name}`, p.desc) + sec(`<div class="grid2"><div>${img(p.pic, p.id === 'PB03' ? 'Ảnh nguyên mẫu PB03' : 'PICKLEBOT ' + p.id, p.id === 'PB03' ? 'screenimg' : 'newphoto')}<p class="note">${p.id === 'PB03' ? 'Ảnh nguyên mẫu PB03 trong hồ sơ dự án.' : 'PICKLEBOT ' + p.id + ' · ' + p.name}</p></div><div><div class="eyebrow">Cấu hình dự kiến</div><h2>${p.name}</h2><p>${p.detail}</p><ul class="features">${p.features.map(x => `<li>${x}</li>`).join('')}</ul>${p.id === 'PB01' ? `<label class="field">Lựa chọn pin<select id="battery"><option value="9000000">Có pin</option><option value="8000000">Chưa pin</option></select></label>` : ''}<div class="price" id="detailprice">${money(p.price)}</div><small>Giá dự kiến · chưa phải báo giá chính thức</small><div class="actions">${btn('Nhận tư vấn cấu hình', 'quote', p.id)}${link('So sánh phiên bản', 'compare')}</div><p class="note">Phù hợp: ${p.aud}</p></div></div>`, 'white') + (p.id === 'PB03' ? sec(intro('Thông số nguyên mẫu', 'Năng lực vận hành PB03.', 'Thông số thiết kế và kết quả ghi nhận trong hồ sơ dự án.') + specs()) : sec(intro('Phạm vi cấu hình', 'Xác nhận trước khi đặt mua.', 'Hồ sơ chưa công bố bảng thông số vận hành riêng đầy đủ cho ' + p.id + '. Đội tư vấn cần xác nhận các chế độ tập, pin, tốc độ và khả năng điều khiển phù hợp.') + compare())) + sec(intro('Hỗ trợ', 'Trải nghiệm trước quyết định mua.', 'Đăng ký demo để kiểm tra tính phù hợp với mặt sân, tần suất luyện tập và nhu cầu của cơ sở.') + btn('Đăng ký thử máy', 'demo', p.id), 'white');

const comparepage = () => head('So sánh', 'Tìm phiên bản của bạn.', 'So sánh giá và các đặc điểm đã được xác nhận trong hồ sơ; thông số chưa xác nhận không được suy diễn.') + sec(compare(), 'white') + sec(intro('Gợi ý lựa chọn', 'Chọn theo nhu cầu thực tế.', 'Không nhất thiết mua bản cao nhất nếu chỉ cần thiết bị tập luyện cơ bản.') + cards()) + cta();

const trainingpage = () => head('Training lab', 'Tập đúng vùng.<br>Tiến bộ từng buổi.', 'Từ kỹ thuật gần lưới đến phản xạ thực chiến. Khám phá 3 chế độ vận hành trên nguyên mẫu PB03.') + sec(trainer(), 'white') + sec(intro('Thư viện kỹ thuật', 'Bài tập theo mục tiêu.', 'Các nội dung gợi ý tập luyện dưới đây mang tính tham khảo, không phải chương trình huấn luyện đã kiểm định.') + `<div class="grid3">${drills.map(d => `<article class="panel"><span class="tag">${d.tag}</span><h3>${d.title}</h3><p>${d.body}</p><p><b>Mục tiêu:</b> ${d.goal}</p><p><b>Gợi ý:</b> ${d.plan}</p></article>`).join('')}</div>`) + sec(intro('Nhịp độ & độ xoáy', 'Điều chỉnh theo trình độ.', 'Nguyên mẫu được báo cáo hỗ trợ ba nhịp cấp bóng và hai hướng tạo xoáy. Cấu hình theo từng phiên bản cần xác nhận.') + `<div class="grid3">${[
  ['7 giây', 'Nhịp chậm', 'Làm quen động tác và điểm tiếp xúc.'],
  ['5 giây', 'Nhịp trung bình', 'Duy trì chuỗi luyện tập ổn định.'],
  ['2,5 giây', 'Nhịp nhanh', 'Thử thách phản xạ khi đã quen thiết bị.'],
].map(x => `<div class="panel"><span class="num">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div>`, 'white') + cta();

const gestureSvg = i => `<svg viewBox="0 0 110 100" aria-hidden="true"><circle cx="55" cy="20" r="10" fill="none" stroke="#192e3b" stroke-width="4"/><path d="M55 31V66 M55 66L39 91 M55 66L71 91" stroke="#192e3b" stroke-width="5" stroke-linecap="round" fill="none"/><path d="${[
  'M55 39L35 39L25 12 M55 39L78 65',
  'M55 39L32 65 M55 39L75 39L85 12',
  'M55 39L35 39L25 12 M55 39L75 39L85 12',
  'M55 39L32 43L74 58 M55 39L78 43L36 58',
][i]}" stroke="#d65324" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;

const technology = () => head('Engineering', 'Công nghệ phục vụ người tập.', 'Phần cứng, hệ thống điều khiển và AI được thiết kế đồng bộ, với năng lực AI chuyên biệt trên PB03.') + sec(intro('01 / Edge AI', 'Xử lý ngay trên thiết bị.', 'Jetson Orin Nano kết hợp camera nhận diện tư thế người dùng. Hệ thống không cần gửi hình ảnh lên máy chủ để xử lý cử chỉ trong chế độ vận hành mô tả.') + `<div class="editorial">${img('image17', 'Ảnh kiểm thử nhận diện cử chỉ')}<div><h3>Trải nghiệm cử chỉ mô phỏng</h3><p>Chọn một cử chỉ để xem lệnh tương ứng. Đây không phải camera AI trực tiếp, không kết nối với máy.</p><div class="gesture" style="margin-top:18px">${['Tay trái', 'Tay phải', 'Hai tay', 'Đan chéo tay'].map((x, i) => `<button data-gesture="${i}" aria-pressed="false">${gestureSvg(i)}<b>${x}</b></button>`).join('')}</div><div class="simstatus" id="gesturestatus" role="status">Chờ bạn chọn cử chỉ.</div></div></div>`, 'white') + sec(intro('02 / Cơ khí', 'Chuyển động đa hướng.', 'Hệ bốn bánh Mecanum dẫn động độc lập cho phép xoay tại chỗ, thay đổi góc phát bóng linh hoạt.') + `<div class="editorial">${img('image7', 'Bản vẽ hệ bánh Mecanum')}<div><h3>4 bánh. 4 động cơ độc lập.</h3><p>Hệ gầm đa hướng Ø97 mm được phát triển để giảm phụ thuộc vào cơ cấu quay trục truyền thống. Cụm di chuyển theo thiết kế có công suất 96 W.</p><p>Khả năng di chuyển phụ thuộc điều kiện bề mặt; không vận hành trên sân trơn hoặc khi chưa kiểm tra khu vực an toàn.</p></div></div>`) + sec(intro('03 / Dual control', 'Hai cách tương tác.', 'Điều khiển tại máy bằng HMI tùy phiên bản hoặc qua Web App Wi-Fi nội bộ theo cấu hình thực tế.') + `<div class="grid2"><article class="panel">${img('image15', 'Ảnh giao diện HMI chế độ cơ bản', 'screenimg')}<h3 style="margin-top:20px">HMI trực tiếp</h3><p>Giao diện thao tác tại thiết bị. PB02 và PB03 có màn hình theo bảng phân cấp.</p></article><article class="panel">${img('image18', 'Giao diện Web App trên điện thoại', 'screenimg')}<h3 style="margin-top:20px">Web App nội bộ</h3><p>Trình duyệt điện thoại kết nối Wi-Fi máy phát, không cần tải ứng dụng. Không phải website thương mại này.</p></article></div>`, 'white') + sec(intro('04 / Ball delivery', 'Từ cơ cấu cấp đến tạo xoáy.', 'Đĩa cấp bốn khay, cơ cấu nâng góc và cặp bánh đà PU tạo ra các tình huống tập khác nhau.') + `<div class="grid3">${[
  ['image3', 'Đĩa cấp 4 khay', 'Cấp bóng tuần tự.'],
  ['image5', 'Cụm bánh đà', 'Hai động cơ 150 W điều chỉnh lệch tốc.'],
  ['image6', 'Cụm nâng góc', 'Điều chỉnh góc phóng theo thiết kế.'],
].map(x => `<div class="panel">${img(x[0], x[1], 'screenimg')}<h3 style="margin-top:20px">${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div>`) + sec(intro('05 / Thông số', 'Thông số nguyên mẫu PB03.', 'Dữ liệu tham chiếu kỹ thuật, không phải thông số bảo đảm cho mọi cấu hình bán ra.') + specs(), 'white') + cta();

const business = () => head('PICKLEBOT for coaching', 'Thiết bị dành cho cơ sở đào tạo.', 'Đưa bài tập lặp lại vào quy trình giảng dạy để HLV có thêm thời gian quan sát và chỉnh sửa động tác.') + sec(cases(), 'white') + sec(intro('Tính toán đầu tư', 'Ước tính chi phí thiết bị trên mỗi buổi.', 'Thay đổi số buổi tập, số máy và thời gian sử dụng để xem chi phí phân bổ đơn giản. Đây không phải dự báo doanh thu hoặc hoàn vốn.') + `<div class="grid2"><div class="calc"><div class="formgrid"><label class="field wide">Cấu hình<select id="calcmodel"><option value="8000000">PB01 chưa pin · 8 triệu</option><option value="9000000">PB01 có pin · 9 triệu</option><option value="12000000">PB02 · 12 triệu</option><option value="30000000" selected>PB03 · 30 triệu</option></select></label><label class="field">Số máy<input type="number" id="calcqty" value="1" min="1" max="100" step="1"></label><label class="field">Buổi / tháng / máy<input type="number" id="calcsessions" value="40" min="1" max="500" step="1"></label><label class="field">Số tháng phân bổ<input type="number" id="calcmonths" value="36" min="1" max="120" step="1"></label><label class="field">Bảo trì mỗi năm<select id="calcservice"><option value="0">Không tính</option><option value="2000000">PB04 · 2 triệu/máy</option></select></label></div><div class="result" aria-live="polite"><small>Chi phí phân bổ / buổi / máy</small><strong id="calcper">—</strong><small id="calctotal"></small></div><p class="note">Chưa tính tiền sân, nhân công, điện, thuế, vận chuyển và thay thế linh kiện ngoài gói. Thời gian bảo trì phân bổ theo tháng.</p></div><div><div class="eyebrow">Lựa chọn theo tần suất</div><h2>Thiết bị phải phù hợp với lịch đào tạo.</h2><p>Với học viện hoặc CLB có lịch lớp thường xuyên, thiết bị có thể được bố trí tại sân cố định và phục vụ nhiều khung giờ. Hãy cân nhắc thời gian sử dụng, diện tích và phương án lưu trữ trước khi chọn phiên bản.</p><div class="actions">${btn('Nhận tư vấn B2B', 'business')}</div></div></div>`) + sec(intro('Quy trình', 'Từ khảo sát đến bàn giao.', 'Quy trình đề xuất cho khách hàng tổ chức, không phải cam kết lịch giao hàng.') + `<div class="steps">${[
  ['Khảo sát nhu cầu', 'Xác định số học viên, lịch tập, vị trí đặt máy, ngân sách và phương thức vận hành.'],
  ['Demo trên sân', 'Trải nghiệm các tình huống phù hợp và kiểm tra khu vực an toàn.'],
  ['Tư vấn cấu hình', 'Đối chiếu PB01/PB02/PB03, xác nhận báo giá và chính sách thương mại.'],
  ['Bàn giao & hỗ trợ', 'Hướng dẫn sử dụng, thống nhất kế hoạch bảo trì theo phiên bản.'],
].map(x => `<div class="step"><div><h3>${x[0]}</h3><p>${x[1]}</p></div></div>`).join('')}</div>`, 'white') + cta();

const guides = [
  ['Chọn phiên bản theo nhu cầu', 'Sản phẩm', 'Bắt đầu bằng yêu cầu bắt buộc: nếu cần AI cử chỉ, chọn PB03; nếu cần HMI nhưng không cần AI, xem PB02; nếu ưu tiên ngân sách và không cần HMI, xem PB01. Xác nhận chức năng vận hành và bảo hành trước khi mua.'],
  ['Luyện Dink tại Kitchen', 'Kỹ thuật', 'Bắt đầu với nhịp chậm, tập giữ mặt vợt ổn định và đưa bóng qua lưới với lực vừa đủ. Ưu tiên chất lượng động tác thay vì số lượng bóng. HLV nên giám sát và điều chỉnh bài tập theo trình độ.'],
  ['Reset ở vùng chuyển tiếp', 'Kỹ thuật', 'Tập giữ trọng tâm và hấp thụ lực bóng để đưa bóng về vùng an toàn. Khởi đầu với bài tập cố định, sau đó mới tăng biến thiên. Dừng khi không thể duy trì kỹ thuật.'],
  ['Chuẩn bị buổi tập an toàn', 'Vận hành', 'Kiểm tra mặt sân khô, khu vực cấp bóng không có người đứng trước máy, tình trạng thiết bị và cách dừng theo hướng dẫn. Chỉ vận hành khi đã được hướng dẫn; không đưa tay vào khoang khi máy đang chạy.'],
  ['Hiểu về điều khiển cử chỉ', 'AI', 'PB03 dùng Jetson Orin Nano và camera nhận diện cử chỉ tại thiết bị. Tập làm quen lệnh khi có giám sát. Không coi nhận diện AI là cơ chế an toàn duy nhất.'],
  ['Bảo quản thiết bị sau buổi tập', 'Bảo trì', 'Dừng máy theo quy trình của đội kỹ thuật, kiểm tra thiết bị trước khi cất, bảo quản nơi khô ráo. Không tự tháo cụm điện hoặc truyền động nếu chưa được hướng dẫn.'],
];
const guidepage = () => head('Kiến thức', 'Tập luyện có phương pháp.', 'Thư viện hướng dẫn tham khảo dành cho người chơi, HLV và cơ sở đào tạo.') + sec(`<label class="field" for="guidesearch">Tìm nội dung</label><input id="guidesearch" class="search" placeholder="Ví dụ: AI, Dink, an toàn"><div class="grid3 articlelist" id="guidegrid">${guides.map((g, i) => `<button data-article="${i}" data-search="${norm(g.join(' '))}"><span class="tag">${g[1]} / 0${i + 1}</span><h3>${g[0]}</h3><p style="font-size:13px">Đọc hướng dẫn →</p></button>`).join('')}</div><div id="article" style="margin-top:24px"></div>`, 'white') + cta();

const support = () => head('Support center', 'Hỗ trợ từ trước đến sau khi mua.', 'Tìm hiểu cấu hình, thao tác sử dụng, an toàn và các dịch vụ dự kiến.') + sec(`<div class="grid3">${[
  ['Hướng dẫn & kiến thức', 'guides', 'Bài tập, lựa chọn cấu hình, vận hành an toàn.'],
  ['Bảo trì & cập nhật', 'service', 'Gói dịch vụ dự kiến PB04 và hỗ trợ kỹ thuật.'],
  ['So sánh cấu hình', 'compare', 'Phân biệt PB01, PB02 và PB03.'],
].map(x => `<div class="panel"><h3>${x[0]}</h3><p>${x[2]}</p><div class="actions">${link('Khám phá', x[1])}</div></div>`).join('')}</div>`, 'white') + sec(intro('FAQ', 'Câu hỏi thường gặp.', 'Tìm kiếm thông tin hoặc mở từng câu trả lời.') + `<input class="search" id="faqsearch" aria-label="Tìm câu hỏi" placeholder="Tìm theo từ khóa...">` + faq()) + cta();

const service = () => head('PB04 / Hỗ trợ kỹ thuật', 'Chăm sóc thiết bị dài hạn.', 'Gói bảo trì và cập nhật phần mềm phù hợp phiên bản theo kế hoạch thương mại hóa dự án.') + sec(`<div class="grid2"><div class="panel"><span class="tag">PB04</span><h2>2.000.000 ₫</h2><p>Giá dự kiến / máy / năm</p><ul class="features"><li>Bảo trì định kỳ theo thỏa thuận</li><li>Cập nhật phần mềm hoặc AI phù hợp phiên bản</li><li>Kiểm tra tình trạng kỹ thuật</li></ul>${btn('Nhận tư vấn bảo trì', 'quote', 'PB04')}</div><div><h3>Phạm vi cần xác nhận</h3><p>Điều kiện bảo hành, lịch bảo trì, linh kiện thay thế, chi phí vận chuyển và hỗ trợ tại chỗ chưa được công bố chính thức. Không coi gói PB04 là bảo hành toàn bộ thiết bị.</p><p>Vui lòng trao đổi với đội dự án trước khi xác nhận dịch vụ.</p></div></div>`, 'white') + cta();

const about = () => head('Về dự án', 'Kỹ thuật Việt. Bắt đầu từ sân tập.', 'PICKLEBOT AI là dự án sinh viên liên ngành kỹ thuật – kinh tế tại Trường Đại học Công nghệ Kỹ thuật Hưng Yên.') + sec(intro('Nguyên mẫu thực tế', 'Từ bản vẽ đến thiết bị.', 'Nhóm phát triển đã hoàn thành thiết kế 3D, chế tạo cơ khí, tích hợp điện tử và chạy thử trên sân theo hồ sơ dự án.') + `<div class="gallery">${img('side', 'Mặt bên nguyên mẫu')}${img('front', 'Màn hình và mặt điều khiển nguyên mẫu')}${img('hopper', 'Khoang chứa bóng nguyên mẫu')}</div>`, 'white') + sec(intro('Minh chứng', 'Kiểm thử trên sân.', 'Các kết quả dưới đây được nhóm dự án báo cáo trên nguyên mẫu, không phải chứng nhận bên thứ ba.') + tests()) + sec(intro('Hành trình', 'Nghiên cứu, chế tạo, hoàn thiện.', 'Đội ngũ kết hợp năng lực kỹ thuật và quản trị kinh doanh.') + `<div class="steps">${[
  ['Thiết kế cơ khí', 'Xây dựng kết cấu 3D, cơ cấu cấp bóng, hệ truyền động và khung vỏ.'],
  ['Tích hợp điện tử & AI', 'Lập trình bộ điều khiển, Web App, HMI và nhận diện cử chỉ tại thiết bị.'],
  ['Kiểm thử thực tế', 'Thử nghiệm điểm rơi, nhịp cấp bóng, độ xoáy và nhận diện cử chỉ trên sân.'],
  ['Định hướng thương mại hóa', 'Tiếp cận cơ sở đào tạo, demo trực tiếp và hoàn thiện quy trình bán hàng, bảo trì.'],
].map(x => `<div class="step"><div><h3>${x[0]}</h3><p>${x[1]}</p></div></div>`).join('')}</div>`, 'white') + cta();

const pages = {
  home,
  products: productpage,
  compare: comparepage,
  training: trainingpage,
  technology,
  business,
  support,
  guides: guidepage,
  service,
  about,
  pb01: () => productdetail(products[0]),
  pb02: () => productdetail(products[1]),
  pb03: () => productdetail(products[2]),
};

const main = document.querySelector('main');
const dialog = document.querySelector('#lead');
const navlinks = document.querySelector('.navlinks');
const mobileBtn = document.querySelector('.mobile');
let current = '';

function closeMenu() {
  navlinks.classList.remove('open');
  mobileBtn.setAttribute('aria-expanded', 'false');
}

function drill(i) {
  const d = drills[i];
  const detail = document.querySelector('#trainingdetail');
  if (!d || !detail) return;
  detail.innerHTML = `<span class="tag">${d.tag}</span><h2 style="font-size:clamp(30px,3.5vw,52px)">${d.title}</h2><p>${d.body}</p><p><b>Mục tiêu:</b> ${d.goal}</p><p><b>${d.plan}</b></p><div class="actions">${btn('Thử bài tập trên sân', 'demo', i === 4 ? 'PB03' : '')}</div>`;
  document.querySelectorAll('.tab[data-drill]').forEach(b => {
    const active = Number(b.dataset.drill) === i;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active);
  });
  document.querySelectorAll('.courtzone').forEach(b => b.classList.toggle('active', Number(b.dataset.drill) === d.zone));
  const x = [295, 366, 445, 405, 366][i];
  document.querySelector('#ballpoint').setAttribute('cx', x);
  document.querySelector('#ballpath').setAttribute('d', `M108 157 Q180 65 ${x} 157`);
}

function calc() {
  if (!document.querySelector('#calcmodel')) return;
  const get = id => Number(document.querySelector('#' + id).value);
  const q = get('calcqty');
  const s = get('calcsessions');
  const m = get('calcmonths');
  const v = get('calcmodel');
  const b = get('calcservice');
  const valid = [q, s, m].every(Number.isInteger) && q >= 1 && q <= 100 && s >= 1 && s <= 500 && m >= 1 && m <= 120;
  document.querySelector('#calcper').textContent = valid ? money(Math.round((v + (b * m) / 12) / (s * m))) : 'Nhập giá trị hợp lệ';
  document.querySelector('#calctotal').textContent = valid ? `Tổng chi phí phân bổ ${money(Math.round(q * (v + (b * m) / 12)))} · ${q * s * m} buổi dự kiến` : '';
}

function route() {
  closeMenu();
  let k = location.hash.slice(1) || 'home';
  if (!pages[k]) k = 'home';
  if (k === current) return;
  current = k;
  main.innerHTML = pages[k]();
  document.querySelectorAll('.navlinks a').forEach(a => {
    const active = a.hash === '#' + k ||
      (a.hash === '#products' && ['compare', 'pb01', 'pb02', 'pb03'].includes(k)) ||
      (a.hash === '#support' && ['guides', 'service'].includes(k));
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  drill(0);
  calc();
  window.scrollTo(0, 0);
  document.title = 'PICKLEBOT AI | ' + ({
    home: 'Làm chủ từng đường bóng',
    products: 'Dòng sản phẩm',
    training: 'Trung tâm bài tập',
    technology: 'Công nghệ',
    business: 'Giải pháp B2B',
    support: 'Hỗ trợ',
    about: 'Về dự án',
  }[k] || k.toUpperCase());
}

window.addEventListener('hashchange', route);
mobileBtn.addEventListener('click', e => {
  const open = navlinks.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});

const skipLink = document.querySelector('#skiplink');
if (skipLink) {
  skipLink.addEventListener('click', e => {
    e.preventDefault();
    main.focus();
    main.scrollIntoView();
  });
}

let opener;
document.addEventListener('click', e => {
  if (e.target.closest('.navlinks a, .brand')) closeMenu();
  const b = e.target.closest('[data-lead]');
  if (b) {
    opener = b;
    document.querySelector('#leadform').reset();
    document.querySelector('#formstatus').textContent = '';
    document.querySelector('#leadtitle').textContent = b.dataset.lead === 'quote'
      ? 'Nhận tư vấn cấu hình'
      : b.dataset.lead === 'business'
        ? 'Tư vấn cho cơ sở đào tạo'
        : 'Đăng ký trải nghiệm';
    document.querySelector('#leadversion').value = b.dataset.version || '';
    if (b.dataset.version === 'PB01' && document.querySelector('#battery')) {
      document.querySelector('[name=need]').value = 'PB01 – ' + (document.querySelector('#battery').value === '8000000' ? 'chưa pin' : 'có pin');
    }
    dialog.showModal();
    return;
  }
  if (e.target.closest('[data-close]')) dialog.close();
  const d = e.target.closest('[data-drill]');
  if (d) drill(Number(d.dataset.drill));
  const g = e.target.closest('[data-gesture]');
  if (g) {
    const i = Number(g.dataset.gesture);
    document.querySelectorAll('[data-gesture]').forEach(x => {
      x.classList.toggle('active', x === g);
      x.setAttribute('aria-pressed', x === g);
    });
    document.querySelector('#gesturestatus').textContent = [
      'Lệnh minh họa: gọi bóng về Kitchen.',
      'Lệnh minh họa: gọi bóng về Mid-court.',
      'Lệnh minh họa: gọi bóng về Baseline.',
      'Lệnh minh họa: yêu cầu dừng bắn.',
    ][i] + ' Không có lệnh nào được gửi đến máy.';
  }
  const a = e.target.closest('[data-article]');
  if (a) {
    const t = guides[Number(a.dataset.article)];
    document.querySelector('#article').innerHTML = `<article class="article"><span class="tag">${t[1]}</span><h2 style="font-size:34px">${t[0]}</h2><p>${t[2]}</p><p class="note">Hướng dẫn tham khảo, không thay thế tài liệu vận hành chính thức hoặc hướng dẫn của HLV.</p></article>`;
    document.querySelector('#article').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
});

dialog.addEventListener('close', () => opener?.focus());
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});

document.querySelector('#leadform').addEventListener('submit', e => {
  e.preventDefault();
  const p = e.currentTarget.phone.value.replace(/[\s.-]/g, '');
  const st = document.querySelector('#formstatus');
  if (!/^(0\d{9}|\+84\d{9})$/.test(p)) {
    st.textContent = 'Vui lòng nhập số điện thoại Việt Nam hợp lệ (10 số hoặc +84).';
    e.currentTarget.phone.focus();
    return;
  }
  e.currentTarget.reset();
  st.textContent = 'Đã gửi thử thành công. Không có thông tin nào được gửi hoặc lưu.';
});

document.addEventListener('input', e => {
  if (e.target.id.startsWith('calc')) calc();
  if (e.target.id === 'guidesearch') {
    const q = norm(e.target.value);
    document.querySelectorAll('[data-search]').forEach(x => {
      x.hidden = !x.dataset.search.includes(q);
    });
  }
  if (e.target.id === 'faqsearch') {
    const q = norm(e.target.value);
    document.querySelectorAll('#faq details').forEach(x => {
      x.hidden = !norm(x.textContent).includes(q);
    });
  }
});

document.addEventListener('change', e => {
  if (e.target.id.startsWith('calc')) calc();
  if (e.target.id === 'battery') {
    document.querySelector('#detailprice').textContent = money(Number(e.target.value));
  }
});

route();
