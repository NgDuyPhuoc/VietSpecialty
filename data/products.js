export const products = [
  {
    id: 1,
    name: 'Bánh pía sầu riêng Sóc Trăng',
    category: 'Bánh kẹo', province: 'Sóc Trăng',
    store: 'Đặc Sản Phương Nam',
    price: 125000,
    oldPrice: 150000,
    rating: 4.9,
    old: 328,
    tag: 'Bán chạy',
    emoji: '🥮',
    image: 'assets/images/products/banh-pia-soc-trang.jpg',
    description: 'Bánh pía thơm mềm với lớp vỏ nhiều tầng, nhân đậu xanh béo bùi hòa quyện cùng hương sầu riêng đặc trưng. Phù hợp làm quà biếu gia đình và bạn bè.',
    fullDescription: 'Bánh pía Sóc Trăng gây ấn tượng với lớp vỏ nhiều tầng mềm nhẹ, phần nhân đậu xanh bùi và hương sầu riêng đặc trưng. Khi ăn, vị ngọt dịu, độ béo của nhân và mùi thơm hòa quyện tạo nên hương vị quen thuộc của món bánh miền Tây. Sản phẩm phù hợp để dùng trong những buổi trà chiều hoặc làm quà chia sẻ cùng gia đình, bạn bè.',
    servingSuggestion: 'Có thể cắt bánh thành miếng nhỏ và dùng cùng trà nóng để cân bằng vị ngọt.'
  },
  { id: 2, name: 'Kẹo dừa truyền thống Bến Tre', category: 'Bánh kẹo', province: 'Bến Tre', store: 'Đặc Sản Phương Nam', price: 85000, oldPrice: 99000, rating: 4.8, sold: 246, tag: 'Đặc sản nổi bật', emoji: '🥥', image: 'assets/images/products/keo-dua-ben-tre.jpg', description: 'Kẹo dừa thơm ngậy vị nước cốt dừa, độ ngọt vừa phải, được đóng gói tiện lợi để thưởng thức hoặc làm quà.', fullDescription: 'Kẹo dừa Bến Tre mang hương thơm rõ của dừa, vị ngọt và kết cấu dẻo đặc trưng. Đây là món quà gắn với vùng đất xứ dừa, thích hợp để nhâm nhi trong những lúc nghỉ ngơi hoặc dùng khi tiếp khách. Hương vị giản dị, dễ nhận biết giúp sản phẩm phù hợp với người yêu thích các món bánh kẹo truyền thống.', servingSuggestion: 'Dùng trực tiếp như món ăn nhẹ; có thể bày cùng trà khi tiếp khách.' },
  { id: 3, name: 'Cà phê rang xay Buôn Ma Thuột', category: 'Đồ uống', province: 'Đắk Lắk', store: 'Đặc Sản Miền Trung', price: 169000, oldPrice: 189000, rating: 4.9, sold: 512, tag: 'Được yêu thích', emoji: '☕', image: 'assets/images/products/ca-phe-buon-ma-thuot.jpg', description: 'Hạt cà phê tuyển chọn từ vùng đất đỏ bazan, rang vừa để giữ hương thơm đậm đà và hậu vị đặc trưng của Tây Nguyên.', fullDescription: 'Cà phê rang xay Buôn Ma Thuột được giới thiệu với hương thơm đậm và hậu vị rõ nét, gợi nhắc vùng đất đỏ bazan Tây Nguyên. Sản phẩm dành cho người yêu thích một tách cà phê có vị mạnh, phù hợp để bắt đầu ngày mới hoặc thưởng thức trong giờ nghỉ. Hình thức rang xay tiện cho việc lựa chọn cách pha quen thuộc tại nhà.', servingSuggestion: 'Pha theo dụng cụ bạn thường dùng và điều chỉnh lượng cà phê theo khẩu vị.' },
  { id: 4, name: 'Trà sen Tây Hồ thượng hạng', category: 'Đồ uống', province: 'Hà Nội', store: 'Tinh Hoa Bắc Bộ', price: 220000, oldPrice: 250000, rating: 4.7, sold: 137, tag: 'Quà tinh tế', emoji: '🍵', image: 'assets/images/products/tra-sen-tay-ho.jpg', description: 'Trà ướp hương sen thanh nhã, mang hương thơm dịu và vị trà sâu. Lựa chọn trang nhã cho những dịp gặp gỡ, biếu tặng.', fullDescription: 'Trà sen Tây Hồ kết hợp hương sen thanh nhã với vị trà sâu, tạo cảm giác nhẹ nhàng khi thưởng thức. Sản phẩm phù hợp cho những khoảng thời gian thư thái, buổi trò chuyện hoặc làm món quà trang nhã dành cho người thân. Hương trà dịu giúp tạo nên một lựa chọn khác biệt bên cạnh các thức uống có vị đậm.', servingSuggestion: 'Dùng với nước nóng và thưởng thức chậm để cảm nhận hương trà.' },
  { id: 5, name: 'Nước mắm Phú Quốc truyền thống', category: 'Gia vị', province: 'Kiên Giang', store: 'Đặc Sản Phương Nam', price: 145000, oldPrice: 160000, rating: 4.8, sold: 291, tag: 'Tinh hoa biển', emoji: '🐟', image: 'assets/images/products/nuoc-mam-phu-quoc.jpg', description: 'Nước mắm truyền thống có màu cánh gián đẹp, vị đậm đà, thích hợp dùng chấm hoặc nêm nếm món ăn gia đình.', fullDescription: 'Nước mắm Phú Quốc truyền thống có màu cánh gián và vị đậm đà, phù hợp với nhiều cách chế biến quen thuộc trong bữa ăn Việt. Có thể dùng làm nước chấm hoặc nêm nếm các món kho, món xào theo khẩu vị gia đình. Đây là sản phẩm gia vị tiêu biểu của vùng biển Phú Quốc, dành cho người muốn bổ sung vị mặn thơm đặc trưng vào món ăn.', servingSuggestion: 'Dùng làm nước chấm hoặc nêm từng lượng nhỏ rồi điều chỉnh theo khẩu vị.' },
  { id: 6, name: 'Hạt điều rang muối Bình Phước', category: 'Hạt dinh dưỡng', province: 'Bình Phước', store: 'Đặc Sản Phương Nam', price: 115000, oldPrice: 135000, rating: 4.8, sold: 184, tag: 'Ăn vặt lành ngon', emoji: '🥜', image: 'assets/images/products/hat-dieu-binh-phuoc.jpg', description: 'Hạt điều tuyển chọn, rang giòn cùng chút muối để làm nổi bật vị bùi tự nhiên. Đóng gói kín, tiện dùng hằng ngày.', fullDescription: 'Hạt điều rang muối Bình Phước có vị bùi tự nhiên, kết hợp lớp rang giòn và chút mặn nhẹ. Sản phẩm thích hợp làm món ăn nhẹ trong ngày, dùng khi đi chơi hoặc bày cùng các món ăn vặt khác. Hương vị dễ ăn và cách dùng đơn giản giúp hạt điều trở thành lựa chọn tiện lợi cho những lúc cần một món nhâm nhi.', servingSuggestion: 'Có thể dùng trực tiếp hoặc bày trong đĩa ăn nhẹ khi gặp gỡ bạn bè.' },
  { id: 7, name: 'Tôm khô Cà Mau loại ngon', category: 'Hải sản khô', province: 'Cà Mau', store: 'Đặc Sản Phương Nam', price: 285000, oldPrice: 320000, rating: 4.9, sold: 203, tag: 'Đặc sản miền biển', emoji: '🦐', image: 'assets/images/products/tom-kho-ca-mau.jpg', description: 'Tôm khô có vị ngọt tự nhiên, thường dùng nấu canh, làm gỏi hoặc ăn kèm các món dân dã. Sản phẩm phù hợp cho căn bếp Việt.', fullDescription: 'Tôm khô Cà Mau có vị ngọt tự nhiên và thường góp mặt trong nhiều món ăn dân dã. Tôm có thể dùng để nấu canh, làm gỏi hoặc ăn kèm các món phù hợp với khẩu vị gia đình. Sản phẩm mang hương vị miền biển, giúp bữa cơm thêm phong phú và thuận tiện khi muốn chuẩn bị món ăn từ nguyên liệu khô.', servingSuggestion: 'Ngâm mềm trước khi chế biến; thử dùng trong món canh hoặc gỏi quen thuộc.' },
  { id: 8, name: 'Mè xửng Huế truyền thống', category: 'Bánh kẹo', province: 'Thừa Thiên Huế', store: 'Đặc Sản Miền Trung', price: 95000, oldPrice: 110000, rating: 4.7, sold: 159, tag: 'Vị xưa cố đô', emoji: '🍯', image: 'assets/images/products/me-xung-hue.jpg', description: 'Mè xửng dẻo thơm, kết hợp vị ngọt dịu và mè rang bùi. Thưởng thức cùng trà nóng để cảm nhận nét tinh tế của ẩm thực Huế.', fullDescription: 'Mè xửng Huế kết hợp vị ngọt dịu, độ dẻo và hương mè rang bùi. Món bánh truyền thống này thường được thưởng thức từng miếng nhỏ, phù hợp dùng trong giờ nghỉ hoặc làm quà gợi nhớ nét ẩm thực cố đô. Khi nhâm nhi, vị mè thơm và vị ngọt tạo nên sự cân bằng dễ chịu, nhất là khi dùng cùng trà.', servingSuggestion: 'Thưởng thức từng miếng nhỏ cùng trà nóng để cảm nhận vị mè rang.' },
  { id: 9, name: 'Mít sấy giòn nguyên vị miền Tây', category: 'Trái cây sấy', province: 'Tiền Giang', store: 'Đặc Sản Phương Nam', price: 89000, oldPrice: 105000, rating: 4.8, sold: 176, tag: 'Sấy giòn tự nhiên', emoji: '🥭', image: 'assets/images/products/mit-say-mien-tay.jpg', description: 'Mít chín được tuyển chọn và sấy giòn để giữ vị ngọt thơm tự nhiên. Đóng gói kín, tiện thưởng thức và làm quà.', fullDescription: 'Mít sấy giòn giữ lại hương thơm và vị ngọt tự nhiên của mít chín, tạo nên món ăn nhẹ tiện dùng trong ngày. Sản phẩm phù hợp để mang theo khi đi học, đi làm hoặc chia sẻ trong những buổi gặp mặt. Hương vị trái cây quen thuộc cùng kết cấu giòn giúp đây là lựa chọn dành cho người yêu thích các món trái cây sấy.', servingSuggestion: 'Dùng trực tiếp như món ăn nhẹ; bảo quản kín sau khi mở gói theo hướng dẫn trên bao bì.' },
  { id: 10, name: 'Chuối sấy dẻo Cầu Đất', category: 'Trái cây sấy', province: 'Lâm Đồng', store: 'Đặc Sản Miền Trung', price: 76000, oldPrice: 90000, rating: 4.7, sold: 121, tag: 'Đặc sản nhà vườn', emoji: '🍌', image: 'assets/images/products/chuoi-say-cau-dat.jpg', description: 'Chuối chín sấy dẻo có vị ngọt thanh, mềm thơm và dễ dùng trong bữa ăn nhẹ hoặc mang theo khi đi xa.', fullDescription: 'Chuối sấy dẻo Cầu Đất có vị ngọt thanh, kết cấu mềm và hương thơm nhẹ của chuối chín. Sản phẩm thuận tiện để dùng như bữa ăn nhẹ hoặc mang theo khi di chuyển. Đây là cách thưởng thức chuối gọn gàng, phù hợp với người muốn đổi vị giữa các bữa và yêu thích những món đặc sản từ nông sản địa phương.', servingSuggestion: 'Dùng trực tiếp; đóng kín bao bì sau khi lấy sản phẩm để giữ chất lượng.' },
  { id: 11, name: 'Bánh tét Trà Cuôn', category: 'Bánh kẹo', province: 'Trà Vinh', store: 'Đặc Sản Phương Nam', price: 110000, oldPrice: 110000, rating: 0, sold: 0, tag: 'Làng nghề Trà Cuôn', emoji: '🍙', image: 'assets/images/products/banh-tet-tra-cuon-photo.png', imageCredit: 'Ảnh: Bánh tét Trà Cuôn Hai Lý', description: 'Bánh tét Trà Cuôn đặc sản Trà Vinh với nếp dẻo thơm, màu sắc tự nhiên và phần nhân đậu xanh, thịt mỡ đậm đà. Món bánh truyền thống được làm quanh năm tại làng nghề Trà Cuôn.', fullDescription: 'Bánh tét Trà Cuôn là đặc sản gắn với làng nghề Trà Cuôn, Trà Vinh. Bánh có phần nếp dẻo thơm, màu sắc tự nhiên cùng phần nhân đậu xanh và thịt mỡ đậm đà. Món bánh truyền thống thường xuất hiện trong dịp sum họp, đồng thời cũng có thể dùng trong bữa ăn gia đình. Sản phẩm gợi nét ẩm thực mộc mạc của miền Tây Nam Bộ.', servingSuggestion: 'Cắt thành khoanh vừa ăn; có thể dùng trong bữa chính hoặc bữa ăn nhẹ.' }
];
export const seedProductIds = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11001]);
export const categories = [{ name: 'Bánh kẹo', emoji: '🍪', count: 128 }, { name: 'Đồ uống', emoji: '☕', count: 86 }, { name: 'Gia vị', emoji: '🧂', count: 74 }, { name: 'Hạt dinh dưỡng', emoji: '🥜', count: 52 }, { name: 'Hải sản khô', emoji: '🦐', count: 63 }, { name: 'Trái cây sấy', emoji: '🥭', count: 41 }];
export const provinces = [{ name: 'Miền Tây', place: 'Bến Tre · Sóc Trăng · Cà Mau', image: 'assets/images/regions/mien-tay.jpg' }, { name: 'Tây Nguyên', place: 'Đắk Lắk · Gia Lai', image: 'assets/images/regions/tay-nguyen.jpg' }, { name: 'Miền Trung', place: 'Huế · Quảng Nam', image: 'assets/images/regions/mien-trung-hue.jpg' }];

const productEdits = (() => { try { return JSON.parse(localStorage.getItem('vs-product-edits') || '{"items":[],"removed":[]}'); } catch { return { items: [], removed: [] }; } })();
for (const id of productEdits.removed || []) { const index = products.findIndex(product => product.id === id); if (index >= 0) products.splice(index, 1); }
for (const edited of productEdits.items || []) { const index = products.findIndex(product => product.id === edited.id); if (index >= 0) products[index] = edited; else products.push(edited); }

// Keep the canonical product photo when an older browser-saved edit still points to the demo image.
const banhPia = products.find(product => product.id === 1);
if (banhPia) {
  const canonicalImage = 'assets/images/products/banh-pia-soc-trang.jpg';
  banhPia.image = canonicalImage;
  const savedBanhPia = (productEdits.items || []).find(product => product.id === 1);
  if (savedBanhPia && savedBanhPia.image !== canonicalImage) {
    savedBanhPia.image = canonicalImage;
    try { localStorage.setItem('vs-product-edits', JSON.stringify(productEdits)); } catch { }
  }
}
export function saveProduct(product) {
  const state = (() => { try { return JSON.parse(localStorage.getItem('vs-product-edits') || '{"items":[],"removed":[]}'); } catch { return { items: [], removed: [] }; } })();
  state.items = (state.items || []).filter(item => item.id !== product.id).concat(product);
  state.removed = (state.removed || []).filter(id => id !== product.id);
  localStorage.setItem('vs-product-edits', JSON.stringify(state));
  const index = products.findIndex(item => item.id === product.id); if (index >= 0) products[index] = product; else products.push(product);
  if (!categories.some(category => category.name === product.category)) categories.push({ name: product.category, emoji: '✳', count: 0 });
}
export function deleteProduct(id) {
  const state = (() => { try { return JSON.parse(localStorage.getItem('vs-product-edits') || '{"items":[],"removed":[]}'); } catch { return { items: [], removed: [] }; } })();
  state.items = (state.items || []).filter(item => item.id !== id);
  if (seedProductIds.has(id)) state.removed = [...new Set([...(state.removed || []), id])];
  localStorage.setItem('vs-product-edits', JSON.stringify(state));
  const index = products.findIndex(item => item.id === id); if (index >= 0) products.splice(index, 1);
}
