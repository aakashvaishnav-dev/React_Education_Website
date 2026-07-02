import { useState, useMemo } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
// प्रीमियम और क्लीन यूआई के लिए आवश्यक आइकॉन्स
import { Image as ImageIcon, PlusCircle, Trash2, Filter, Layers, SlidersHorizontal, Eye } from "lucide-react";

export default function Gallery() {
  // गैलरी फॉर्म स्टेट
  const [form, setForm] = useState({ title: "", category: "Infrastructure", url: "" });
  const [activeFilter, setActiveFilter] = useState("All");

  // शुरुआती डमी डेटा (SIMS Raipur कैम्पस गैलरी के अनुसार)
  const [galleryItems, setGalleryItems] = useState([
    {
      id: 1,
      title: "Advanced AI & Robotics Lab",
      category: "Infrastructure",
      url: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 2,
      title: "Annual Sports Meet 2026",
      category: "Sports",
      url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 3,
      title: "TechX Hackathon Coding Deck",
      category: "Events",
      url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=60"
    }
  ]);

  const categories = ["Infrastructure", "Events", "Sports", "Placements"];

  // फ़िल्टर लॉजिक
  const filteredItems = useMemo(() => {
    if (activeFilter === "All") return galleryItems;
    return galleryItems.filter(item => item.category === activeFilter);
  }, [galleryItems, activeFilter]);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.url) return;

    const newItem = {
      id: Date.now(),
      title: form.title,
      category: form.category,
      url: form.url
    };

    setGalleryItems([newItem, ...galleryItems]);
    setForm({ title: "", category: "Infrastructure", url: "" });
  };

  const handleDelete = (id) => {
    setGalleryItems(galleryItems.filter(item => item.id !== id));
  };

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* 1. Header Engine */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <ImageIcon className="text-blue-600 w-6 h-6" /> Gallery Asset Control
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Upload, organize, and categorize campus visual records displayed on the public loop.
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2 flex items-center gap-3 self-start sm:self-auto">
            <Layers className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-bold text-blue-900">
              Total Assets Live: <span className="text-blue-600 ml-1 font-black">{galleryItems.length}</span>
            </div>
          </div>
        </div>

        {/* 2. Dynamic Category Filter Ribbon */}
        <div className="flex flex-wrap items-center gap-1.5 mb-6 bg-slate-100/60 p-1.5 rounded-xl w-fit">
          <button
            onClick={() => setActiveFilter("All")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer ${
              activeFilter === "All" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            All Media ({galleryItems.length})
          </button>
          {categories.map((cat) => {
            const count = galleryItems.filter(i => i.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer ${
                  activeFilter === cat ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* 3. Operational Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Asset Uploader Form Card (1/3 Width) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                Ingest New Asset
              </h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Image Caption / Title</label>
                <input type="text" name="title" value={form.title} onChange={handleInputChange} placeholder="e.g., Chemistry Lab Matrix" className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700" required />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Asset Category</label>
                <select name="category" value={form.category} onChange={handleInputChange} className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-600 bg-white">
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Image Resource URL</label>
                <input type="url" name="url" value={form.url} onChange={handleInputChange} placeholder="https://unsplash.com/... or cloud link" className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700 font-mono" required />
              </div>

              <button type="submit" className="w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 transition-colors duration-150 cursor-pointer">
                Push to Public Grid
              </button>
            </form>
          </div>

          {/* Media Interactive Grid Showcase (2/3 Width) */}
          <div className="lg:col-span-2">
            {filteredItems.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                <SlidersHorizontal className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="mt-3 text-sm font-semibold text-slate-500">No media components found mapping this filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group hover:border-blue-100 transition-all duration-200 flex flex-col">
                    
                    {/* Image Box with overlay controls */}
                    <div className="relative aspect-video bg-slate-100 overflow-hidden">
                      <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <span className="absolute top-3 left-3 text-[10px] font-bold tracking-wider uppercase text-blue-600 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-md shadow-sm">
                        {item.category}
                      </span>
                    </div>

                    {/* Meta and Trash Deck */}
                    <div className="p-4 flex items-center justify-between gap-3 bg-white mt-auto">
                      <div className="truncate">
                        <h3 className="font-bold text-slate-800 text-sm tracking-tight truncate">
                          {item.title}
                        </h3>
                        <p className="text-[10px] text-slate-400 font-mono truncate mt-0.5">
                          ID: {item.id}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-xl bg-slate-50 text-slate-400 border border-slate-100 hover:text-red-600 hover:bg-red-50 hover:border-red-100 transition-all duration-150 cursor-pointer shrink-0"
                        title="Delete Asset"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}