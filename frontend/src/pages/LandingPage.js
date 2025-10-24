import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TreePine, Users, Heart, Search, Shield, Database } from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Quản lý thành viên",
      description: "Thêm, chỉnh sửa và theo dõi thông tin chi tiết của từng thành viên trong gia đình",
      color: "from-teal-400 to-teal-500"
    },
    {
      icon: <TreePine className="w-8 h-8" />,
      title: "Trực quan hóa cây gia phả",
      description: "Xem sơ đồ cây gia phả trực quan với đầy đủ các mối quan hệ giữa các thế hệ",
      color: "from-blue-400 to-blue-500"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Quản lý quan hệ",
      description: "Thiết lập và theo dõi các mối quan hệ cha mẹ - con cái và hôn nhân",
      color: "from-pink-400 to-pink-500"
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "Tìm kiếm nâng cao",
      description: "Tìm kiếm và lọc thành viên theo tên, gia đình, giới tính và nhiều tiêu chí khác",
      color: "from-purple-400 to-purple-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Bảo mật cao",
      description: "Hệ thống xác thực JWT đảm bảo dữ liệu gia đình được bảo vệ an toàn",
      color: "from-green-400 to-green-500"
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Lưu trữ vĩnh viễn",
      description: "Dữ liệu được lưu trữ an toàn và có thể truy cập bất cứ lúc nào",
      color: "from-orange-400 to-orange-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-2 rounded-xl shadow-lg">
                <TreePine className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk' }}>
                Cây Gia Phả
              </h1>
            </div>
            <Button
              onClick={() => navigate("/auth")}
              data-testid="header-login-btn"
              variant="outline"
              className="border-teal-500 text-teal-600 hover:bg-teal-50"
            >
              Đăng nhập
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="inline-block mb-6 animate-fade-in">
            <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-6 rounded-3xl shadow-2xl">
              <TreePine className="w-20 h-20 text-white" />
            </div>
          </div>
          <h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-800 mb-6 animate-fade-in"
            style={{ fontFamily: 'Space Grotesk' }}
          >
            Khám Phá Lịch Sử
            <br />
            <span className="bg-gradient-to-r from-teal-500 to-blue-500 bg-clip-text text-transparent">
              Gia Đình Bạn
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Ghi nhận và lưu giữ những câu chuyện gia đình qua nhiều thế hệ. 
            Kết nối với những người thân yêu và xây dựng di sản cho tương lai.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate("/auth")}
              data-testid="hero-get-started-btn"
              size="lg"
              className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl"
            >
              Bắt đầu ngay
            </Button>
            <Button
              onClick={() => {
                document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
              }}
              data-testid="hero-learn-more-btn"
              size="lg"
              variant="outline"
              className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 text-lg px-8 py-6 rounded-xl"
            >
              Tìm hiểu thêm
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-8 text-center bg-white/80 backdrop-blur-sm border-0 shadow-lg card-hover">
            <div className="bg-gradient-to-br from-teal-100 to-teal-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <TreePine className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">Dễ sử dụng</h3>
            <p className="text-gray-600">Giao diện thân thiện, dễ dàng cho mọi người</p>
          </Card>
          <Card className="p-8 text-center bg-white/80 backdrop-blur-sm border-0 shadow-lg card-hover">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">An toàn</h3>
            <p className="text-gray-600">Dữ liệu được bảo mật và lưu trữ an toàn</p>
          </Card>
          <Card className="p-8 text-center bg-white/80 backdrop-blur-sm border-0 shadow-lg card-hover">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">Kết nối</h3>
            <p className="text-gray-600">Liên kết các thế hệ trong gia đình</p>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4"
            style={{ fontFamily: 'Space Grotesk' }}
          >
            Tính năng nổi bật
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Công cụ toàn diện để quản lý và trực quan hóa cây gia phả của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg card-hover"
              data-testid={`feature-card-${index}`}
            >
              <div className={`bg-gradient-to-br ${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-white shadow-md`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="bg-gradient-to-r from-teal-500 to-blue-500 border-0 shadow-2xl overflow-hidden">
          <div className="p-12 text-center text-white">
            <h2 
              className="text-4xl sm:text-5xl font-bold mb-6"
              style={{ fontFamily: 'Space Grotesk' }}
            >
              Sẵn sàng bắt đầu chưa?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Tham gia ngay hôm nay và bắt đầu xây dựng cây gia phả của bạn
            </p>
            <Button
              onClick={() => navigate("/auth")}
              data-testid="cta-get-started-btn"
              size="lg"
              className="bg-white text-teal-600 hover:bg-gray-100 text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl"
            >
              Bắt đầu miễn phí
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-2 rounded-xl">
                <TreePine className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk' }}>
                Cây Gia Phả
              </span>
            </div>
            <p className="text-gray-600">
              © 2025 Cây Gia Phả. Lưu giữ di sản gia đình.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
