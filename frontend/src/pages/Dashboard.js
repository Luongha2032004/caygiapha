import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { TreePine, Users, Heart, LogOut, Plus, Edit, Trash2, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:5001";
const API = `${BACKEND_URL}/api`;

const Dashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [families, setFamilies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingFamily, setEditingFamily] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: ""
  });

  // Lấy danh sách gia đình
  const fetchFamilies = async () => {
    try {
      const res = await axios.get(`${API}/families`);
      setFamilies(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Không thể tải danh sách gia đình");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFamilies();
  }, []);

  // Lưu gia đình (thêm / sửa)
  const handleSaveFamily = async (e) => {
    e.preventDefault();
    try {
      if (editingFamily) {
        await axios.put(`${API}/families/${editingFamily._id}`, formData);
        toast.success("Cập nhật gia đình thành công");
      } else {
        await axios.post(`${API}/families`, formData);
        toast.success("Thêm gia đình mới thành công");
      }
      setDialogOpen(false);
      setEditingFamily(null);
      setFormData({ name: "", description: "" });
      fetchFamilies();
    } catch (error) {
      console.error(error);
      toast.error("Có lỗi xảy ra khi lưu gia đình");
    }
  };

  // Chỉnh sửa
  const handleEdit = (family) => {
    setEditingFamily(family);
    setFormData({
      name: family.name,
      description: family.description || ""
    });
    setDialogOpen(true);
  };

  // Xóa
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa gia đình này?")) return;
    try {
      await axios.delete(`${API}/families/${id}`);
      toast.success("Đã xóa gia đình");
      fetchFamilies();
    } catch (error) {
      toast.error("Không thể xóa gia đình");
    }
  };

  // Mở form tạo mới
  const openCreateDialog = () => {
    setEditingFamily(null);
    setFormData({ name: "", description: "" });
    setDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-2 rounded-xl">
                <TreePine className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk' }}>
                Cây Gia Phả
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
                <span className="text-sm text-gray-600">Xin chào,</span>
                <span className="font-semibold text-gray-800">{user.username}</span>
              </div>
              <Button
                variant="ghost"
                onClick={onLogout}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk' }}>Danh sách gia đình</h2>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={openCreateDialog}
                  className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Thêm gia đình
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingFamily ? "Chỉnh sửa gia đình" : "Thêm gia đình mới"}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSaveFamily} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Tên gia đình *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Mô tả</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                      Hủy
                    </Button>
                    <Button type="submit">
                      {editingFamily ? "Cập nhật" : "Tạo mới"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {families.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <TreePine className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>Chưa có gia đình nào. Hãy tạo gia đình đầu tiên!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {families.map((family) => (
                <Card key={family._id} className="p-5 border border-gray-200 rounded-lg card-hover">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{family.name}</h3>
                  {family.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{family.description}</p>
                  )}
                  <div className="flex gap-2 mt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate(`/tree/${family._id}`)}
                      className="flex-1"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Xem cây
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(family)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    {user.role === "Admin" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(family._id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
