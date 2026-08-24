/**
 * Toàn bộ chữ nghĩa cố định của website — bê nguyên văn từ theme WordPress cũ.
 * Sửa nội dung ở đây, không sửa rải rác trong các trang.
 */

export const THUONG_HIEU = {
  ten: 'GTA Detailing',
  tieuDeTrai: 'GTA Detailing:',
  khuVuc: 'Phan rang - tháp chàm',
  khauHieu: 'High-Octane Precision. The Rockstar Treatment.',
  moTaChanTrang:
    'The ultimate destination for high-performance automotive care. Precision-engineered detailing, ceramic protection, and restoration.',
  banQuyen: '© 2024 GTA Detailing — Built for the streets.',
};

export const LIEN_HE = {
  dienThoai: '090 123 4567',
  dienThoaiDayDu: '+84 90 123 4567',
  dienThoaiGoi: 'tel:0901234567',
  email: 'ops@gtadetailing.vn',
  diaChiDong1: '123 Detailing Lane,',
  diaChiDong2: 'Center District, Phan Rang',
};

export const MENU = [
  { nhan: 'Home', duongDan: '/' },
  { nhan: 'Services', duongDan: '/dich-vu' },
  { nhan: 'About', duongDan: '/gioi-thieu' },
  { nhan: 'Blog', duongDan: '/blog' },
];

export const CHAN_TRANG_CHUYEN_MON = [
  'Ceramic Coating',
  'Paint Correction',
  'Interior Detail',
  'Window Tinting',
  'PPF Install',
];

/** Ảnh dùng khi danh mục/gói dịch vụ chưa có ảnh riêng */
export const ANH_MAC_DINH =
  'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop';

/** Trang chủ */
export const TRANG_CHU = {
  veChungToi: [
    'Chào mừng đến với **GTA Detailing**. Chúng tôi đại diện cho đỉnh cao của việc chăm sóc xe hơi giữa lòng thành phố. Ra đời từ niềm đam mê sự chính xác và hiểu biết sâu sắc về các dòng xe hiệu suất cao, studio của chúng tôi không chỉ là một cửa hàng—nó là một thánh địa dành cho những người đam mê sự hoàn hảo.',
    'Đội ngũ của chúng tôi sử dụng các dòng ceramic hàng đầu, kỹ thuật hiệu chỉnh sơn tỉ mỉ và quy trình phục hồi nội thất chuyên nghiệp. Chúng tôi coi mỗi chiếc xe như một tác phẩm nghệ thuật, đảm bảo rằng sự chăm sóc đạt chuẩn "Rockstar" không chỉ là một khẩu hiệu, mà là một cam kết về sự xuất sắc trên mọi nẻo đường.',
  ],
  suMenhMoTa:
    'Chúng tôi không chỉ làm sạch xe; chúng tôi khôi phục đẳng cấp. Tọa lạc tại trung tâm thành phố, GTA Detailing cung cấp các dịch vụ trẻ hóa ô tô cấp độ cao nhất cho những ai khao khát sự uy quyền trên từng cung đường. Không đường tắt. Không thỏa hiệp với bụi bẩn.',
};

/** Trang dịch vụ — 3 bước quy trình */
export const QUY_TRINH = [
  {
    buoc: '01',
    tieuDe: 'Chuẩn Bị',
    moTa: 'Tẩy rửa hóa học & làm sạch bằng đất sét để loại bỏ hoàn toàn tạp chất bề mặt.',
  },
  {
    buoc: '02',
    tieuDe: 'Hiệu Chỉnh',
    moTa: 'Đánh bóng chuyên nghiệp bằng máy để loại bỏ vết xước mạng nhện, trầy xước và oxy hóa.',
  },
  {
    buoc: '03',
    tieuDe: 'Bảo Vệ',
    moTa: 'Phủ các lớp Ceramic kháng nước hoặc sáp bảo vệ độ bóng cao.',
  },
];

/** Trang giới thiệu */
export const GIOI_THIEU = [
  {
    tieuDe: 'Về Chúng Tôi',
    noiDung:
      'GTA Detailing không chỉ là một garage, mà là biểu tượng của sự tỉ mỉ và đam mê xe hơi tại Phan Rang. Chúng tôi được thành lập với mục tiêu mang tiêu chuẩn chăm sóc xe quốc tế đến với mỗi khách hàng, biến việc bảo dưỡng xe trở thành một trải nghiệm nghệ thuật thực thụ.',
    inNghieng: true,
  },
  {
    tieuDe: 'Tầm Nhìn',
    noiDung:
      'Chúng tôi hướng tới việc trở thành đơn vị dẫn đầu trong lĩnh vực Detailing cao cấp tại khu vực miền Trung, kiến tạo một cộng đồng yêu xe văn minh, nơi giá trị của sự chính xác và vẻ đẹp nguyên bản luôn được đặt lên hàng đầu.',
    inNghieng: false,
  },
  {
    tieuDe: 'Sứ Mệnh',
    noiDung:
      'Sứ mệnh của GTA là bảo vệ tài sản và niềm tự hào của chủ xe bằng những giải pháp công nghệ tiên tiến nhất. Chúng tôi cam kết sử dụng 100% sản phẩm chính hãng, quy trình chuẩn mực và đội ngũ kỹ thuật viên tận tâm để mang lại sự hài lòng tuyệt đối trong từng chi tiết.',
    inNghieng: false,
  },
];

/**
 * Cột trái (ảnh nghệ thuật + nút đặt lịch).
 * Trong theme WordPress cũ khối này đang bị chú thích (tắt), nhưng bố cục 40%/60%
 * được thiết kế cho nó. Đặt false nếu muốn giống hệt bản đang chạy.
 */
export const HIEN_COT_TRAI = true;
