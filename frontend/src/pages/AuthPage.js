import React, { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Users, TreePine } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AuthPage = ({ onLogin }) => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
    role: "Member",
  });
  const [loading, setLoading] = useState(false);

  // ✅ Đăng nhập
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/login`, loginData);
      const token = response.data.access_token || response.data.token;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        toast.success("Đăng nhập thành công!");
        onLogin(response.data.user, token);
        navigate("/"); // ✅ chuyển hướng về trang chính
      } else {
        toast.error("Không nhận được token từ server!");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
          "Đăng nhập thất bại. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  // ✅ Đăng ký
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/register`, registerData);
      const token = response.data.access_token || response.data.token;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        toast.success("Đăng ký thành công!");
        onLogin(response.data.user, token);
        navigate("/");
      } else {
        toast.error("Không nhận được token từ server!");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.detail || "Đăng ký thất bại. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-6xl flex items-center justify-center gap-12">
        {/* Left side */}
        <div className="hidden lg:flex flex-col items-start max-w-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-3 rounded-2xl shadow-lg">
              <TreePine className="w-10 h-10 text-white" />
            </div>
            <h1
              className="text-5xl font-bold text-gray-800"
              style={{ fontFamily: "Space Grotesk" }}
            >
              Cây Gia Phả
            </h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Khám phá và ghi nhận lịch sử gia đình của bạn. Kết nối với những thế
            hệ đi trước và xây dựng di sản cho tương lai.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="bg-teal-100 p-2 rounded-lg mt-1">
                <Users className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">
                  Quản lý thành viên
                </h3>
                <p className="text-gray-600 text-sm">
                  Thêm, chỉnh sửa và theo dõi thông tin các thành viên trong gia
                  đình
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-blue-100 p-2 rounded-lg mt-1">
                <TreePine className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">
                  Trực quan hóa cây gia phả
                </h3>
                <p className="text-gray-600 text-sm">
                  Xem sơ đồ cây gia phả trực quan với đầy đủ quan hệ
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side */}
        <Card className="w-full max-w-md p-8 shadow-2xl rounded-2xl bg-white border-0">
          <div className="lg:hidden flex items-center justify-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-2 rounded-xl">
              <TreePine className="w-8 h-8 text-white" />
            </div>
            <h1
              className="text-3xl font-bold text-gray-800"
              style={{ fontFamily: "Space Grotesk" }}
            >
              Cây Gia Phả
            </h1>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Đăng nhập</TabsTrigger>
              <TabsTrigger value="register">Đăng ký</TabsTrigger>
            </TabsList>

            {/* Tab Đăng nhập */}
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <Label htmlFor="login-username" className="text-gray-700">
                    Tên đăng nhập
                  </Label>
                  <Input
                    id="login-username"
                    type="text"
                    placeholder="Nhập tên đăng nhập"
                    value={loginData.username}
                    onChange={(e) =>
                      setLoginData({ ...loginData, username: e.target.value })
                    }
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="login-password" className="text-gray-700">
                    Mật khẩu
                  </Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Nhập mật khẩu"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    required
                    className="mt-2"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-medium py-3 rounded-lg shadow-md"
                >
                  {loading ? "Đang xử lý..." : "Đăng nhập"}
                </Button>
              </form>
            </TabsContent>

            {/* Tab Đăng ký */}
            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <Label htmlFor="register-username" className="text-gray-700">
                    Tên đăng nhập
                  </Label>
                  <Input
                    id="register-username"
                    type="text"
                    placeholder="Chọn tên đăng nhập"
                    value={registerData.username}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        username: e.target.value,
                      })
                    }
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="register-email" className="text-gray-700">
                    Email
                  </Label>
                  <Input
                    id="register-email"
                    type="email"
                    placeholder="Nhập địa chỉ email"
                    value={registerData.email}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        email: e.target.value,
                      })
                    }
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="register-password" className="text-gray-700">
                    Mật khẩu
                  </Label>
                  <Input
                    id="register-password"
                    type="password"
                    placeholder="Tạo mật khẩu"
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password: e.target.value,
                      })
                    }
                    required
                    className="mt-2"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-medium py-3 rounded-lg shadow-md"
                >
                  {loading ? "Đang xử lý..." : "Đăng ký"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default AuthPage;
