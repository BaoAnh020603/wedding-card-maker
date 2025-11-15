import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Heart, Sparkles, Palette, Download, 
  CheckCircle, Star, ArrowRight 
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/templates');
    } else {
      navigate('/register');
    }
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Thiết Kế Thiệp Cưới
              <br />
              <span className="gradient-text">Độc Đáo & Ý Nghĩa</span>
            </h1>
            <p className="hero-description">
              Tạo thiệp cưới đẹp mắt, chuyên nghiệp chỉ trong vài phút. 
              Tùy chỉnh mọi chi tiết theo phong cách riêng của bạn.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary btn-large" onClick={handleGetStarted}>
                <Sparkles size={24} />
                Bắt đầu ngay
              </button>
              <button className="btn btn-outline btn-large" onClick={() => navigate('/templates')}>
                Xem mẫu thiệp
                <ArrowRight size={20} />
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Mẫu thiệp</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10k+</span>
                <span className="stat-label">Người dùng</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4.9★</span>
                <span className="stat-label">Đánh giá</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <div className="card-preview-showcase">
              <div className="showcase-card card-1">
                <div className="card-mock" style={{ background: 'linear-gradient(135deg, #fff5f5 0%, #ffe4e1 100%)' }}>
                  <Heart size={40} color="#ff69b4" fill="#ff69b4" />
                </div>
              </div>
              <div className="showcase-card card-2">
                <div className="card-mock" style={{ background: 'linear-gradient(135deg, #f0fff4 0%, #d4edda 100%)' }}>
                  <Heart size={40} color="#2e7d32" fill="#2e7d32" />
                </div>
              </div>
              <div className="showcase-card card-3">
                <div className="card-mock" style={{ background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)' }}>
                  <Heart size={40} color="#0277bd" fill="#0277bd" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Tính Năng Nổi Bật</h2>
            <p>Mọi thứ bạn cần để tạo thiệp cưới hoàn hảo</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Palette size={32} />
              </div>
              <h3>Tùy Chỉnh Linh Hoạt</h3>
              <p>
                Thay đổi màu sắc, font chữ, hình ảnh và bố cục theo ý muốn. 
                Mọi chi tiết đều có thể chỉnh sửa.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Sparkles size={32} />
              </div>
              <h3>Mẫu Thiết Kế Đẹp</h3>
              <p>
                Hàng trăm mẫu thiệp được thiết kế bởi chuyên gia, 
                phù hợp với mọi phong cách.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Download size={32} />
              </div>
              <h3>Tải Xuống Dễ Dàng</h3>
              <p>
                Tải thiệp về định dạng PNG chất lượng cao, 
                sẵn sàng để in hoặc chia sẻ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>Cách Hoạt Động</h2>
            <p>Chỉ 3 bước đơn giản</p>
          </div>

          <div className="steps-container">
            <div className="step-item">
              <div className="step-number">1</div>
              <h3>Chọn Mẫu</h3>
              <p>Duyệt qua bộ sưu tập và chọn mẫu thiệp yêu thích</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step-item">
              <div className="step-number">2</div>
              <h3>Tùy Chỉnh</h3>
              <p>Thêm thông tin, ảnh và điều chỉnh theo sở thích</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step-item">
              <div className="step-number">3</div>
              <h3>Tải Xuống</h3>
              <p>Lưu thiệp và sẵn sàng để in hoặc gửi đi</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Khách Hàng Nói Gì</h2>
            <p>Trải nghiệm từ những cặp đôi đã sử dụng</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
              </div>
              <p className="testimonial-text">
                "Thiệp cưới đẹp tuyệt vời! Dễ dùng và có nhiều mẫu đẹp. 
                Chúng tôi rất hài lòng với kết quả."
              </p>
              <p className="testimonial-author">- Minh & Hương</p>
            </div>

            <div className="testimonial-card">
              <div className="stars">
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
              </div>
              <p className="testimonial-text">
                "Tiết kiệm rất nhiều thời gian và chi phí. 
                Thiết kế chuyên nghiệp mà không cần thuê designer."
              </p>
              <p className="testimonial-author">- Tuấn & Linh</p>
            </div>

            <div className="testimonial-card">
              <div className="stars">
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
                <Star size={16} fill="#ffc107" color="#ffc107" />
              </div>
              <p className="testimonial-text">
                "Giao diện thân thiện, dễ sử dụng. 
                Thiệp in ra rất đẹp và ấn tượng!"
              </p>
              <p className="testimonial-author">- Đức & Mai</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container cta-content">
          <h2>Sẵn Sàng Tạo Thiệp Cưới Của Bạn?</h2>
          <p>Bắt đầu ngay hôm nay và tạo thiệp cưới độc đáo trong vài phút</p>
          <button className="btn btn-primary btn-large" onClick={handleGetStarted}>
            <Sparkles size={24} />
            Bắt đầu miễn phí
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;