"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Edit, Image as ImageIcon } from "lucide-react";
import { getApiUrl } from "@/lib/api";

interface AlbumImage {
  id?: string;
  url: string;
  caption?: string;
}

interface Album {
  id: string;
  title: string;
  date: string;
  category: string;
  thumbnail: string;
  status?: string;
  images: AlbumImage[];
}

export default function AdminPage() {
  const router = useRouter();
  const [albums, setAlbums] = useState<Album[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<Album | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("FOOD_SHARING");
  const [thumbnail, setThumbnail] = useState("");
  
  useEffect(() => {
    // 마운트 시 인증 토큰 확인
    const token = localStorage.getItem("hm_admin_token");
    if (!token) {
      alert("로그인이 필요합니다.");
      router.push("/");
      return;
    }
    fetchAlbums();
  }, []);

  const fetchAlbums = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(getApiUrl("/albums"));
      if (res.ok) {
        const data = await res.json();
        setAlbums(data);
      } else {
        throw new Error(`Server responded with ${res.status}`);
      }
    } catch (error) {
      console.error("Failed to fetch albums", error);
      alert("백엔드 서버에 연결할 수 없습니다. 서버가 켜져 있는지 확인해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  const openModal = (album?: Album) => {
    if (album) {
      setEditingAlbum(album);
      setTitle(album.title);
      setDate(album.date || "");
      setCategory(album.category || "FOOD_SHARING");
      setThumbnail(album.thumbnail || "");
    } else {
      setEditingAlbum(null);
      setTitle("");
      setDate("");
      setCategory("FOOD_SHARING");
      setThumbnail("");
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingAlbum(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("hm_admin_token");
      const payload = { title, date, category };
      // 썸네일 추가 등은 백엔드 구현에 맞추어 보완 가능
      const method = editingAlbum ? "PATCH" : "POST";
      const url = editingAlbum 
        ? getApiUrl(`/admin/albums/${editingAlbum.id}`)
        : getApiUrl("/admin/albums");
        
      const res = await fetch(url, {
        method,
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert(editingAlbum ? "수정되었습니다." : "추가되었습니다.");
        closeModal();
        fetchAlbums();
      } else if (res.status === 401) {
        alert("인증이 만료되었습니다. 다시 로그인해주세요.");
        localStorage.removeItem("hm_admin_token");
        router.push("/");
      } else {
        alert("작업에 실패했습니다.");
      }
    } catch (error) {
      console.error(error);
      alert("에러가 발생했습니다.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("정말 삭제하시겠습니까?")) return;
    try {
      const token = localStorage.getItem("hm_admin_token");
      const res = await fetch(getApiUrl(`/admin/albums/${id}`), {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (res.ok) {
        alert("삭제되었습니다.");
        fetchAlbums();
      } else if (res.status === 401) {
        alert("인증이 만료되었습니다. 다시 로그인해주세요.");
        localStorage.removeItem("hm_admin_token");
        router.push("/");
      }
    } catch (error) {
      console.error(error);
      alert("에러가 발생했습니다.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Title & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-[#32221A] p-6 rounded-2xl shadow-sm border border-brand-gold/10">
        <div>
          <h2 className="text-2xl font-bold text-brand-navy dark:text-brand-grey">성도의 교제 (앨범) 관리</h2>
          <p className="text-brand-navy-light/70 dark:text-brand-grey/70 text-sm mt-1">홈페이지에 표시될 사진 앨범을 추가, 수정, 삭제할 수 있습니다.</p>
        </div>
        <button
          onClick={() => openModal()}
          className="cursor-pointer flex items-center gap-2 px-5 py-2.5 bg-brand-gold hover:bg-[#c2a348] text-white dark:text-brand-navy text-sm font-bold rounded-xl transition-colors shadow-md shadow-brand-gold/20"
        >
          <Plus size={18} />
          새 앨범 추가
        </button>
      </div>

      {/* Album List */}
      {isLoading ? (
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-gold"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {albums.map((album) => (
            <div key={album.id} className="bg-white dark:bg-[#32221A] rounded-2xl overflow-hidden shadow-sm border border-brand-gold/10 flex flex-col group hover:shadow-md transition-shadow">
              <div className="aspect-video relative bg-brand-grey/20 flex items-center justify-center overflow-hidden">
                {album.thumbnail ? (
                  <img src={album.thumbnail} alt={album.title} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={40} className="text-brand-navy-light/30" />
                )}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-white">
                  {album.images?.length || 0} Photos
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-brand-gold font-semibold mb-1">{album.category}</div>
                  <h3 className="text-lg font-bold text-brand-navy dark:text-white mb-2 line-clamp-1">{album.title}</h3>
                  <div className="text-sm text-brand-navy-light/70 dark:text-brand-grey/70">{album.date}</div>
                </div>
                <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-brand-gold/10">
                  <button onClick={() => openModal(album)} className="cursor-pointer p-2 text-brand-navy-light hover:text-brand-gold hover:bg-brand-gold/10 rounded-lg transition-colors" aria-label="수정">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(album.id)} className="cursor-pointer p-2 text-brand-navy-light hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors" aria-label="삭제">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {albums.length === 0 && (
            <div className="col-span-full py-12 text-center text-brand-navy-light/50 bg-white/50 dark:bg-[#32221A]/50 rounded-2xl border border-dashed border-brand-gold/30">
              등록된 앨범이 없습니다.
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#32221A] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-brand-gold/20">
            <div className="px-6 py-4 border-b border-brand-gold/10 bg-brand-beige/30 dark:bg-black/20 flex justify-between items-center">
              <h3 className="text-lg font-bold text-brand-navy dark:text-white">
                {editingAlbum ? "앨범 수정" : "새 앨범 추가"}
              </h3>
              <button onClick={closeModal} className="text-brand-navy-light hover:text-brand-navy dark:text-brand-grey dark:hover:text-white cursor-pointer p-1">
                &times;
              </button>
            </div>
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">앨범 제목</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 dark:text-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">날짜 (YYYY-MM-DD)</label>
                  <input
                    type="text"
                    placeholder="2026-06-16"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 dark:text-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-navy dark:text-brand-grey mb-1">카테고리</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-black/30 border border-brand-gold/20 rounded-xl focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 dark:text-white transition-all"
                  >
                    <option value="FOOD_SHARING">음식나눔</option>
                    <option value="FELLOWSHIP">친교</option>
                    <option value="RETREAT">수련회</option>
                    <option value="WORSHIP">예배</option>
                    <option value="REGISTRATION">등록식</option>
                    <option value="COMMUNION">성찬식</option>
                    <option value="DOCTRINE_STUDY">교리공부</option>
                    <option value="CHURCH_NEWS">교회 소식</option>
                  </select>
                </div>
                
                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={closeModal} className="px-5 py-2.5 rounded-xl text-sm font-bold text-brand-navy-light bg-brand-grey/20 hover:bg-brand-grey/40 dark:text-brand-grey dark:bg-white/5 dark:hover:bg-white/10 transition-colors cursor-pointer">
                    취소
                  </button>
                  <button type="submit" className="px-5 py-2.5 rounded-xl text-sm font-bold text-white dark:text-brand-navy bg-brand-gold hover:bg-[#c2a348] transition-colors shadow-md shadow-brand-gold/20 cursor-pointer">
                    {editingAlbum ? "수정" : "추가"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
