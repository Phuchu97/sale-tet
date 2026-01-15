import { Button } from '../components/ui/Button';
// @ts-ignore
import quaTet1 from '../assets/images/ChatGPT-Image1.png';
// @ts-ignore
import quaTet2 from '../assets/images/ChatGPT-Image2.png';
// @ts-ignore
import quaTet3 from '../assets/images/ChatGPT-Image3.png';
// @ts-ignore
import quaTet4 from '../assets/images/ChatGPT-Image4.png';
// @ts-ignore
import quaTet5 from '../assets/images/ChatGPT-Image5.png';

import banner1 from '../assets/images/Banner1.png';

interface GiftBasket {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  price: string;
  features: string[];
  image: string;
  category: string;
}

const giftBaskets: GiftBasket[] = [
  {
    id: '1',
    name: 'Giỏ Quà Tết Vàng Kim - Trà Thượng Hạng & Socola Cao Cấp',
    nameEn: 'Golden Tet Gift Basket - Premium Tea & Luxury Chocolates',
    description:
      'Giỏ quà vàng kim sang trọng với trà Richy thượng hạng, socola cao cấp nhập khẩu, cùng các sản phẩm được bày trí tinh tế trong bao bì champagne vàng',
    price: '2,500,000 VNĐ',
    features: [
      'Trà Richy thượng hạng đóng hộp thiết kế độc đáo',
      'Socola cao cấp nhập khẩu (CHOOO)',
      'Bánh kẹo vàng kim cao cấp',
      'Bao bì vải vàng kim sang trọng, trang trí hoa vàng',
    ],
    image: quaTet1,
    category: 'Premium',
  },
  {
    id: '2',
    name: 'Giỏ Quà Tết Hình Quạt - Vàng Rực Rỡ & Thịnh Vượng',
    nameEn: 'Fan-Shaped Tet Gift Basket - Golden Prosperity',
    description:
      'Giỏ quà hình quạt truyền thống với chủ đề vàng cam rực rỡ, mang ý nghĩa thịnh vượng, may mắn. Bao gồm socola Ferrero Rocher, rượu vàng, và các sản phẩm cao cấp',
    price: '1,800,000 VNĐ',
    features: [
      'Thiết kế hình quạt truyền thống độc đáo',
      'Socola Ferrero Rocher cao cấp',
      'Rượu vàng thượng hạng (MR. KASKAD)',
      'Trang trí vàng cam với biểu tượng Tết nổi bật',
    ],
    image: quaTet2,
    category: 'Traditional',
  },
  {
    id: '3',
    name: 'Giỏ Quà Tết Đoàn Viên - Đỏ Vàng Thịnh Vượng',
    nameEn: 'Reunion Tet Gift Basket - Red & Gold Prosperity',
    description:
      'Giỏ quà đỏ vàng truyền thống với tag "Tết Đoàn Viên", thể hiện tình cảm gia đình. Bao gồm socola Godiva, rượu vang đỏ, cà phê Jordan và hoa lan đỏ trang trí',
    price: '3,500,000 VNĐ',
    features: [
      'Socola Godiva cao cấp thiết kế vòng hoa',
      'Rượu vang đỏ thượng hạng',
      'Cà phê Jordan 3 trong 1',
      'Tag "Tết Đoàn Viên" và hoa lan đỏ trang trí',
    ],
    image: quaTet3,
    category: 'Corporate',
  },
  {
    id: '4',
    name: 'Hộp Quà Tết Tranh Dân Gian - Vàng Kim Văn Hóa',
    nameEn: 'Folk Art Tet Gift Box - Golden Cultural Heritage',
    description:
      'Hộp quà vàng kim với nắp in tranh dân gian Việt Nam mô tả lễ hội truyền thống. Bên trong có rượu vang 7 Meros Pro, cà phê, và các sản phẩm được sắp xếp tinh tế',
    price: '2,200,000 VNĐ',
    features: [
      'Nắp hộp in tranh dân gian Việt Nam độc đáo',
      'Rượu vang đỏ 7 Meros Pro thượng hạng',
      'Cà phê và các sản phẩm cao cấp',
      'Thiết kế vàng kim mang đậm văn hóa dân tộc',
    ],
    image: quaTet4,
    category: 'Elegant',
  },
  {
    id: '5',
    name: 'Hộp Quà Tết Công Công - Xanh Vàng Sang Trọng',
    nameEn: 'Peacock Tet Gift Box - Royal Blue & Gold Luxury',
    description:
      'Hộp quà xanh công công và vàng kim sang trọng với thiết kế công công trên nắp hộp. Bao gồm rượu vang DE MERCY Limited Edition, socola KC Golden, cà phê và các sản phẩm cao cấp',
    price: '1,500,000 VNĐ',
    features: [
      'Thiết kế công công xanh vàng độc đáo',
      'Rượu vang DE MERCY Limited Edition',
      'Socola KC Golden cao cấp',
      'Cà phê và các sản phẩm gourmet đa dạng',
    ],
    image: quaTet5,
    category: 'Family',
  },
];

const culturalValues = [
  {
    icon: '🙏',
    title: 'Tôn Trọng Truyền Thống',
    description: 'Giữ gìn và phát huy những giá trị văn hóa tốt đẹp của dân tộc Việt Nam',
  },
  {
    icon: '❤️',
    title: 'Thể Hiện Tình Cảm',
    description: 'Món quà Tết là cách thể hiện tình cảm, sự quan tâm đến người thân, bạn bè',
  },
  {
    icon: '🌟',
    title: 'Mang Lại May Mắn',
    description: 'Mỗi giỏ quà được chuẩn bị với mong muốn mang lại may mắn, thịnh vượng',
  },
  {
    icon: '🎨',
    title: 'Nghệ Thuật Tặng Quà',
    description: 'Nghệ thuật tặng quà Tết thể hiện sự tinh tế và chu đáo trong văn hóa Việt',
  },
];

export const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-yellow-50 to-orange-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-red-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🎋</span>
              <span className="text-xl font-bold bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent">
                Quà Tết Việt Nam
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a
                href="#products"
                className="text-gray-700 hover:text-red-600 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Sản Phẩm
              </a>
              <a
                href="#values"
                className="text-gray-700 hover:text-red-600 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('values')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Giá Trị Văn Hóa
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-red-600 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Về Chúng Tôi
              </a>
              <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white">
                Liên Hệ
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32" style={{ 
        backgroundImage: `url(${banner1})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover'
        }}>
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-yellow-500/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                🎊 Chào Mừng Năm Mới 2024 🎊
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-red-600 via-yellow-500 to-red-600 bg-clip-text text-transparent">
                Giỏ Quà Tết
              </span>
              <br />
              <span className="text-gray-800">Truyền Thống Việt Nam</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Tôn vinh văn hóa Việt Nam với những giỏ quà Tết cao cấp, được chọn lọc kỹ lưỡng,
              <br className="hidden sm:block" />
              thể hiện sự tinh tế và tình cảm chân thành
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
                onClick={() => {
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Khám Phá Sản Phẩm
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-red-600 text-red-600 hover:bg-red-50 text-lg px-8 py-6"
              >
                Tìm Hiểu Thêm
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="mt-16 flex justify-center items-center space-x-8 text-6xl opacity-20">
            <span>🏮</span>
            <span>🎋</span>
            <span>🧧</span>
            <span>🎊</span>
            <span>🏮</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent">
                Sản Phẩm Nổi Bật
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Mỗi giỏ quà được chăm chút tỉ mỉ, kết hợp hài hòa giữa truyền thống và hiện đại
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {giftBaskets.map((basket) => (
              <div
                key={basket.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-red-300 flex flex-col"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden bg-gradient-to-br from-red-50 to-yellow-50">
                  <div className="aspect-square relative">
                    <img
                      src={basket.image}
                      alt={basket.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-full shadow-lg">
                        {basket.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2 group-hover:text-red-600 transition-colors">
                      {basket.name}
                    </h3>
                    <p className="text-xs text-gray-500 italic">{basket.nameEn}</p>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">{basket.description}</p>
                  
                  <div className="mb-4">
                    <ul className="space-y-1.5">
                      {basket.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-xs text-gray-700">
                          <span className="text-red-600 mr-2 mt-0.5 flex-shrink-0">✓</span>
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 mt-auto">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-red-600">{basket.price}</span>
                    </div>
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                      Xem Chi Tiết
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Values Section */}
      <section id="values" className="py-20 bg-gradient-to-b from-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent">
                Giá Trị Văn Hóa
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Mỗi giỏ quà Tết không chỉ là món quà vật chất mà còn là biểu tượng của tình cảm và
              văn hóa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {culturalValues.map((value, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
              >
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
                <div className="mt-6 h-1 w-12 bg-gradient-to-r from-red-600 to-yellow-500 mx-auto rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Presentation Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent">
                  Trình Bày Cao Cấp
                </span>
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Mỗi giỏ quà được đóng gói cẩn thận với bao bì sang trọng, thể hiện sự tôn trọng và
                tình cảm chân thành. Chúng tôi chú trọng đến từng chi tiết nhỏ nhất để tạo nên
                những món quà hoàn hảo.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="text-2xl mr-4">🎨</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Thiết Kế Độc Đáo</h4>
                    <p className="text-gray-600">
                      Bao bì được thiết kế riêng với màu sắc Tết truyền thống
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-4">📦</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Đóng Gói Chuyên Nghiệp</h4>
                    <p className="text-gray-600">
                      Quy trình đóng gói chuẩn, đảm bảo sản phẩm luôn tươi mới
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-4">🎁</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Quà Tặng Kèm</h4>
                    <p className="text-gray-600">
                      Thiệp chúc Tết và bao lì xì được tặng kèm với mỗi giỏ quà
                    </p>
                  </div>
                </div>
              </div>
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white"
              >
                Đặt Hàng Ngay
              </Button>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-red-100 via-yellow-100 to-orange-100 rounded-2xl p-12 text-center shadow-2xl">
                <div className="text-9xl mb-6">🎁</div>
                <div className="space-y-4 text-left bg-white/80 backdrop-blur-sm rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">✨</span>
                    <span className="text-gray-700">Sản phẩm được chọn lọc kỹ lưỡng</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🎨</span>
                    <span className="text-gray-700">Thiết kế độc quyền, sang trọng</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🚚</span>
                    <span className="text-gray-700">Giao hàng nhanh chóng, an toàn</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">💝</span>
                    <span className="text-gray-700">Thể hiện tình cảm chân thành</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-red-700 to-yellow-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Sẵn Sàng Tạo Nên Món Quà Tết Ý Nghĩa?
          </h2>
          <p className="text-xl mb-8 text-red-50">
            Hãy để chúng tôi giúp bạn thể hiện tình cảm và sự quan tâm đến người thân trong dịp
            Tết này
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="outline"
              className="bg-white text-red-600 hover:bg-red-50 border-white text-lg px-8 py-6"
            >
              Xem Catalog
            </Button>
            <Button
              size="lg"
              className="bg-yellow-500 text-gray-900 hover:bg-yellow-400 text-lg px-8 py-6"
            >
              Liên Hệ Tư Vấn
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">🎋</span>
                <span className="text-xl font-bold text-white">Quà Tết Việt Nam</span>
              </div>
              <p className="text-gray-400">
                Chuyên cung cấp giỏ quà Tết cao cấp, thể hiện văn hóa và tình cảm Việt Nam
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Liên Hệ</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📞 Hotline: 1900 1234</li>
                <li>📧 Email: info@quatet.vn</li>
                <li>📍 Địa chỉ: Hà Nội, Việt Nam</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Theo Dõi</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Facebook
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Instagram
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Zalo
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>© 2024 Quà Tết Việt Nam. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

