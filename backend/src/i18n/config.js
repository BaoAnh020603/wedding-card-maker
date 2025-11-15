import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translations
const resources = {
  vi: {
    translation: {
      // Navigation
      'nav.home': 'Trang chủ',
      'nav.templates': 'Mẫu thiệp',
      'nav.myCards': 'Thiệp của tôi',
      'nav.login': 'Đăng nhập',
      'nav.register': 'Đăng ký',
      'nav.logout': 'Đăng xuất',
      
      // Home
      'home.title': 'Thiết Kế Thiệp Cưới',
      'home.subtitle': 'Độc Đáo & Ý Nghĩa',
      'home.description': 'Tạo thiệp cưới đẹp mắt, chuyên nghiệp chỉ trong vài phút. Tùy chỉnh mọi chi tiết theo phong cách riêng của bạn.',
      'home.getStarted': 'Bắt đầu ngay',
      'home.viewTemplates': 'Xem mẫu thiệp',
      
      // Auth
      'auth.login': 'Đăng nhập',
      'auth.register': 'Đăng ký',
      'auth.email': 'Email',
      'auth.password': 'Mật khẩu',
      'auth.name': 'Họ và tên',
      'auth.confirmPassword': 'Xác nhận mật khẩu',
      
      // Editor
      'editor.text': 'Văn bản',
      'editor.image': 'Hình ảnh',
      'editor.background': 'Nền',
      'editor.save': 'Lưu',
      'editor.download': 'Tải xuống',
      'editor.undo': 'Hoàn tác',
      'editor.redo': 'Làm lại',
      
      // Common
      'common.loading': 'Đang tải...',
      'common.error': 'Đã có lỗi xảy ra',
      'common.success': 'Thành công',
      'common.cancel': 'Hủy',
      'common.confirm': 'Xác nhận',
      'common.delete': 'Xóa',
      'common.edit': 'Chỉnh sửa'
    }
  },
  en: {
    translation: {
      // Navigation
      'nav.home': 'Home',
      'nav.templates': 'Templates',
      'nav.myCards': 'My Cards',
      'nav.login': 'Login',
      'nav.register': 'Register',
      'nav.logout': 'Logout',
      
      // Home
      'home.title': 'Design Wedding Cards',
      'home.subtitle': 'Unique & Meaningful',
      'home.description': 'Create beautiful, professional wedding cards in minutes. Customize every detail to your style.',
      'home.getStarted': 'Get Started',
      'home.viewTemplates': 'View Templates',
      
      // Auth
      'auth.login': 'Login',
      'auth.register': 'Register',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.name': 'Full Name',
      'auth.confirmPassword': 'Confirm Password',
      
      // Editor
      'editor.text': 'Text',
      'editor.image': 'Image',
      'editor.background': 'Background',
      'editor.save': 'Save',
      'editor.download': 'Download',
      'editor.undo': 'Undo',
      'editor.redo': 'Redo',
      
      // Common
      'common.loading': 'Loading...',
      'common.error': 'An error occurred',
      'common.success': 'Success',
      'common.cancel': 'Cancel',
      'common.confirm': 'Confirm',
      'common.delete': 'Delete',
      'common.edit': 'Edit'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'vi',
    debug: false,
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;