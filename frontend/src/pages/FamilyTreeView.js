import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { TreePine, ArrowLeft, Users, Plus, Edit, Trash2, UserPlus, Heart } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const FamilyTreeView = ({ user, onLogout }) => {
  const { familyId } = useParams();
  const navigate = useNavigate();
  const [treeData, setTreeData] = useState(null);
  const [family, setFamily] = useState(null);
  const [loading, setLoading] = useState(true);
  const [personDialog, setPersonDialog] = useState(false);
  const [relationshipDialog, setRelationshipDialog] = useState(false);
  const [marriageDialog, setMarriageDialog] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [personFormData, setPersonFormData] = useState({
    name: "",
    birthday_date: "",
    birthday_place: "",
    death_date: "",
    gender: "Nam",
    address: "",
    notes: ""
  });
  const [relationshipFormData, setRelationshipFormData] = useState({
    parent_id: "",
    child_id: "",
    relationship_type: "Cha"
  });
  const [marriageFormData, setMarriageFormData] = useState({
    spouse_id_1: "",
    spouse_id_2: "",
    start_date: "",
    status: "Đang sống chung"
  });

  useEffect(() => {
    fetchData();
  }, [familyId]);

  const fetchData = async () => {
    try {
      const [treeRes, familyRes] = await Promise.all([
        axios.get(`${API}/persons/tree/${familyId}`),
        axios.get(`${API}/families/${familyId}`)
      ]);
      setTreeData(treeRes.data);
      setFamily(familyRes.data);
    } catch (error) {
      toast.error("Không thể tải dữ liệu cây gia phả");
    } finally {
      setLoading(false);
    }
  };

  const handleSavePerson = async (e) => {
    e.preventDefault();
    try {
      const data = { ...personFormData, family_id: familyId };
      if (selectedPerson) {
        await axios.put(`${API}/persons/${selectedPerson.person_id}`, data);
        toast.success("Cập nhật thành viên thành công");
      } else {
        await axios.post(`${API}/persons`, data);
        toast.success("Thêm thành viên mới thành công");
      }
      setPersonDialog(false);
      setSelectedPerson(null);
      resetPersonForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Có lỗi xảy ra");
    }
  };

  const handleSaveRelationship = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/relationships/parent-child`, relationshipFormData);
      toast.success("Thêm quan hệ thành công");
      setRelationshipDialog(false);
      setRelationshipFormData({ parent_id: "", child_id: "", relationship_type: "Cha" });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Có lỗi xảy ra");
    }
  };

  const handleSaveMarriage = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/relationships/marriage`, marriageFormData);
      toast.success("Thêm quan hệ hôn nhân thành công");
      setMarriageDialog(false);
      setMarriageFormData({ spouse_id_1: "", spouse_id_2: "", start_date: "", status: "Đang sống chung" });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Có lỗi xảy ra");
    }
  };

  const handleDeletePerson = async (personId) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa thành viên này?")) return;
    try {
      await axios.delete(`${API}/persons/${personId}`);
      toast.success("Đã xóa thành viên");
      fetchData();
    } catch (error) {
      toast.error("Không thể xóa thành viên");
    }
  };

  const openEditPerson = (person) => {
    setSelectedPerson(person);
    setPersonFormData({
      name: person.name,
      birthday_date: person.birthday_date || "",
      birthday_place: person.birthday_place || "",
      death_date: person.death_date || "",
      gender: person.gender || "Nam",
      address: person.address || "",
      notes: person.notes || ""
    });
    setPersonDialog(true);
  };

  const resetPersonForm = () => {
    setPersonFormData({
      name: "",
      birthday_date: "",
      birthday_place: "",
      death_date: "",
      gender: "Nam",
      address: "",
      notes: ""
    });
  };

  const openAddPerson = () => {
    setSelectedPerson(null);
    resetPersonForm();
    setPersonDialog(true);
  };

  const renderPersonCard = (person, level = 0) => {
    const hasChildren = person.children && person.children.length > 0;
    const hasSpouses = person.spouses && person.spouses.length > 0;
    
    return (
      <div key={person.person_id} className="flex flex-col items-center" style={{ marginLeft: level * 40 }}>
        <Card className="p-4 mb-4 w-72 tree-node border-2 border-gray-200 bg-white shadow-md" data-testid={`person-card-${person.person_id}`}>
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-gray-800">{person.name}</h3>
              {person.gender && (
                <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                  person.gender === "Nam" ? "bg-blue-100 text-blue-700" : "bg-pink-100 text-pink-700"
                }`}>
                  {person.gender}
                </span>
              )}
            </div>
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => openEditPerson(person)}
                data-testid={`edit-person-btn-${person.person_id}`}
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleDeletePerson(person.person_id)}
                data-testid={`delete-person-btn-${person.person_id}`}
                className="text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          {person.birthday_date && (
            <p className="text-sm text-gray-600">Sinh: {person.birthday_date}</p>
          )}
          {person.death_date && (
            <p className="text-sm text-gray-600">Mất: {person.death_date}</p>
          )}
          {person.birthday_place && (
            <p className="text-sm text-gray-600">Nơi sinh: {person.birthday_place}</p>
          )}
          {hasSpouses && (
            <div className="mt-2 pt-2 border-t border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Vợ/Chồng:</p>
              {person.spouses.map((spouse) => {
                const spouseData = treeData.persons.find(p => p.person_id === spouse.person_id);
                return (
                  <p key={spouse.person_id} className="text-sm text-gray-700">
                    {spouseData?.name} ({spouse.status})
                  </p>
                );
              })}
            </div>
          )}
        </Card>
        
        {hasChildren && (
          <div className="flex flex-col items-start pl-8 border-l-2 border-gray-300">
            {person.children.map((child) => {
              const childData = treeData.persons.find(p => p.person_id === child.person_id);
              return childData ? renderPersonCard(childData, level + 1) : null;
            })}
          </div>
        )}
      </div>
    );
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
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                data-testid="back-to-dashboard-btn"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-2 rounded-xl">
                  <TreePine className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk' }}>
                    {family?.name}
                  </h1>
                  {family?.original_place && (
                    <p className="text-sm text-gray-600">Quê: {family.original_place}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={openAddPerson}
                data-testid="add-person-btn"
                className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Thêm thành viên
              </Button>
              <Button
                onClick={() => setRelationshipDialog(true)}
                data-testid="add-relationship-btn"
                variant="outline"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Thêm quan hệ
              </Button>
              <Button
                onClick={() => setMarriageDialog(true)}
                data-testid="add-marriage-btn"
                variant="outline"
              >
                <Heart className="w-4 h-4 mr-2" />
                Thêm hôn nhân
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Tree View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-md p-8 overflow-x-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'Space Grotesk' }}>Sơ đồ cây gia phả</h2>
          {treeData && treeData.persons.length > 0 ? (
            <div className="flex flex-col gap-6">
              {treeData.root_persons.length > 0 ? (
                treeData.root_persons.map(person => renderPersonCard(person))
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p>Các thành viên chưa có quan hệ. Hãy thêm quan hệ cha mẹ - con!</p>
                </div>
              )}
              {/* Show persons without parents */}
              {treeData.root_persons.length === 0 && treeData.persons.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {treeData.persons.map(person => (
                    <div key={person.person_id}>
                      {renderPersonCard(person)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>Chưa có thành viên. Hãy thêm thành viên đầu tiên!</p>
            </div>
          )}
        </div>
      </main>

      {/* Person Dialog */}
      <Dialog open={personDialog} onOpenChange={setPersonDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedPerson ? "Chỉnh sửa thành viên" : "Thêm thành viên mới"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSavePerson} className="space-y-4">
            <div>
              <Label htmlFor="person-name">Họ và tên *</Label>
              <Input
                id="person-name"
                data-testid="person-name-input"
                value={personFormData.name}
                onChange={(e) => setPersonFormData({ ...personFormData, name: e.target.value })}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="person-gender">Giới tính</Label>
                <select
                  id="person-gender"
                  data-testid="person-gender-select"
                  value={personFormData.gender}
                  onChange={(e) => setPersonFormData({ ...personFormData, gender: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
              <div>
                <Label htmlFor="birthday-date">Ngày sinh</Label>
                <Input
                  id="birthday-date"
                  data-testid="person-birthday-input"
                  type="date"
                  value={personFormData.birthday_date}
                  onChange={(e) => setPersonFormData({ ...personFormData, birthday_date: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="birthday-place">Nơi sinh</Label>
                <Input
                  id="birthday-place"
                  data-testid="person-birthday-place-input"
                  value={personFormData.birthday_place}
                  onChange={(e) => setPersonFormData({ ...personFormData, birthday_place: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="death-date">Ngày mất</Label>
                <Input
                  id="death-date"
                  data-testid="person-death-date-input"
                  type="date"
                  value={personFormData.death_date}
                  onChange={(e) => setPersonFormData({ ...personFormData, death_date: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="address">Địa chỉ</Label>
              <Input
                id="address"
                data-testid="person-address-input"
                value={personFormData.address}
                onChange={(e) => setPersonFormData({ ...personFormData, address: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="notes">Ghi chú</Label>
              <Textarea
                id="notes"
                data-testid="person-notes-input"
                value={personFormData.notes}
                onChange={(e) => setPersonFormData({ ...personFormData, notes: e.target.value })}
                rows={3}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setPersonDialog(false)}>
                Hủy
              </Button>
              <Button type="submit" data-testid="person-save-btn">
                {selectedPerson ? "Cập nhật" : "Tạo mới"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Relationship Dialog */}
      <Dialog open={relationshipDialog} onOpenChange={setRelationshipDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Thêm quan hệ cha mẹ - con</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveRelationship} className="space-y-4">
            <div>
              <Label htmlFor="parent-select">Cha/Mẹ *</Label>
              <select
                id="parent-select"
                data-testid="parent-select"
                value={relationshipFormData.parent_id}
                onChange={(e) => setRelationshipFormData({ ...relationshipFormData, parent_id: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Chọn cha/mẹ</option>
                {treeData?.persons.map(person => (
                  <option key={person.person_id} value={person.person_id}>
                    {person.name} {person.gender && `(${person.gender})`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="child-select">Con *</Label>
              <select
                id="child-select"
                data-testid="child-select"
                value={relationshipFormData.child_id}
                onChange={(e) => setRelationshipFormData({ ...relationshipFormData, child_id: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Chọn con</option>
                {treeData?.persons.map(person => (
                  <option key={person.person_id} value={person.person_id}>
                    {person.name} {person.gender && `(${person.gender})`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="relationship-type">Loại quan hệ</Label>
              <select
                id="relationship-type"
                data-testid="relationship-type-select"
                value={relationshipFormData.relationship_type}
                onChange={(e) => setRelationshipFormData({ ...relationshipFormData, relationship_type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="Cha">Cha</option>
                <option value="Mẹ">Mẹ</option>
                <option value="Con nuôi">Con nuôi</option>
              </select>
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setRelationshipDialog(false)}>
                Hủy
              </Button>
              <Button type="submit" data-testid="relationship-save-btn">Thêm</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Marriage Dialog */}
      <Dialog open={marriageDialog} onOpenChange={setMarriageDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Thêm quan hệ hôn nhân</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveMarriage} className="space-y-4">
            <div>
              <Label htmlFor="spouse1-select">Vợ/Chồng 1 *</Label>
              <select
                id="spouse1-select"
                data-testid="spouse1-select"
                value={marriageFormData.spouse_id_1}
                onChange={(e) => setMarriageFormData({ ...marriageFormData, spouse_id_1: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Chọn người 1</option>
                {treeData?.persons.map(person => (
                  <option key={person.person_id} value={person.person_id}>
                    {person.name} {person.gender && `(${person.gender})`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="spouse2-select">Vợ/Chồng 2 *</Label>
              <select
                id="spouse2-select"
                data-testid="spouse2-select"
                value={marriageFormData.spouse_id_2}
                onChange={(e) => setMarriageFormData({ ...marriageFormData, spouse_id_2: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              >
                <option value="">Chọn người 2</option>
                {treeData?.persons.map(person => (
                  <option key={person.person_id} value={person.person_id}>
                    {person.name} {person.gender && `(${person.gender})`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="start-date">Ngày kết hôn</Label>
              <Input
                id="start-date"
                data-testid="marriage-start-date-input"
                type="date"
                value={marriageFormData.start_date}
                onChange={(e) => setMarriageFormData({ ...marriageFormData, start_date: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="marriage-status">Tình trạng</Label>
              <select
                id="marriage-status"
                data-testid="marriage-status-select"
                value={marriageFormData.status}
                onChange={(e) => setMarriageFormData({ ...marriageFormData, status: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="Đang sống chung">Đang sống chung</option>
                <option value="Ly hôn">Ly hôn</option>
                <option value="Một bên mất">Một bên mất</option>
              </select>
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setMarriageDialog(false)}>
                Hủy
              </Button>
              <Button type="submit" data-testid="marriage-save-btn">Thêm</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FamilyTreeView;