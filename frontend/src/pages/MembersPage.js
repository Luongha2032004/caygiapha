import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { TreePine, ArrowLeft, Users, Search, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const MembersPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [persons, setPersons] = useState([]);
  const [families, setFamilies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");
  const [filterFamily, setFilterFamily] = useState("");
  const [filterGender, setFilterGender] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    searchPersons();
  }, [searchName, filterFamily, filterGender]);

  const fetchData = async () => {
    try {
      const [personsRes, familiesRes] = await Promise.all([
        axios.get(`${API}/persons`),
        axios.get(`${API}/families`)
      ]);
      setPersons(personsRes.data);
      setFamilies(familiesRes.data);
    } catch (error) {
      toast.error("Không thể tải dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  const searchPersons = async () => {
    try {
      const params = {};
      if (searchName) params.name = searchName;
      if (filterFamily) params.family_id = filterFamily;
      if (filterGender) params.gender = filterGender;

      const response = await axios.get(`${API}/persons`, { params });
      setPersons(response.data);
    } catch (error) {
      toast.error("Không thể tìm kiếm");
    }
  };

  const getFamilyName = (familyId) => {
    const family = families.find(f => f.family_id === familyId);
    return family ? family.name : "Không rõ";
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
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk' }}>
                  Tất cả thành viên
                </h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <Card className="p-6 mb-6 bg-white rounded-xl shadow-md border-0">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-800">Tìm kiếm và lọc</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Tìm theo tên</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  data-testid="search-name-input"
                  placeholder="Nhập tên..."
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Lọc theo gia đình</label>
              <select
                data-testid="filter-family-select"
                value={filterFamily}
                onChange={(e) => setFilterFamily(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="">Tất cả gia đình</option>
                {families.map(family => (
                  <option key={family.family_id} value={family.family_id}>
                    {family.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Lọc theo giới tính</label>
              <select
                data-testid="filter-gender-select"
                value={filterGender}
                onChange={(e) => setFilterGender(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="">Tất cả</option>
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Members List */}
        <Card className="p-6 bg-white rounded-xl shadow-md border-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Space Grotesk' }}>
              Danh sách thành viên ({persons.length})
            </h2>
          </div>

          {persons.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>Không tìm thấy thành viên nào</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {persons.map((person) => (
                <Card key={person.person_id} className="p-5 border border-gray-200 rounded-lg card-hover" data-testid={`member-card-${person.person_id}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{person.name}</h3>
                      {person.gender && (
                        <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                          person.gender === "Nam" ? "bg-blue-100 text-blue-700" : "bg-pink-100 text-pink-700"
                        }`}>
                          {person.gender}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><span className="font-medium">Gia đình:</span> {getFamilyName(person.family_id)}</p>
                    {person.birthday_date && (
                      <p><span className="font-medium">Sinh:</span> {person.birthday_date}</p>
                    )}
                    {person.birthday_place && (
                      <p><span className="font-medium">Nơi sinh:</span> {person.birthday_place}</p>
                    )}
                    {person.death_date && (
                      <p><span className="font-medium">Mất:</span> {person.death_date}</p>
                    )}
                    {person.address && (
                      <p><span className="font-medium">Địa chỉ:</span> {person.address}</p>
                    )}
                  </div>
                  {person.notes && (
                    <p className="text-sm text-gray-500 mt-3 pt-3 border-t border-gray-200 line-clamp-2">
                      {person.notes}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};

export default MembersPage;