import { useEffect, useState } from "react";
import { addTestimonial, updateTestimonial } from "../../../services/testimonialService";
import toast from "react-hot-toast";

export default function TestimonialForm({ onAdded, editItem, clearEdit }) {
  const [form, setForm] = useState({
    name: "",
    course: "",
    rating: 5,
    review: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name || "",
        course: editItem.course || "",
        rating: editItem.rating || 5,
        review: editItem.review || "",
      });
    } else {
      setForm({ name: "", course: "", rating: 5, review: "" });
    }
  }, [editItem]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.review.trim()) {
      toast.error("Name and Review are required!");
      return;
    }

    try {
      setLoading(true);
      const payload = { ...form, rating: Number(form.rating) };

      if (editItem) {
        await updateTestimonial(editItem.id, payload);
        toast.success("Testimonial updated!");
      } else {
        await addTestimonial(payload);
        toast.success("New testimonial added!");
      }

      setForm({ name: "", course: "", rating: 5, review: "" });
      clearEdit?.();
      onAdded?.();
    } catch (error) {
      console.error(error);
      toast.error("Operation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full rounded-xl border border-slate-200 p-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Student Name</label>
        <input
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Course</label>
        <input
          name="course"
          value={form.course}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Star Rating</label>
        <select name="rating" value={form.rating} onChange={handleChange} className={inputClass}>
          {[5, 4, 3, 2, 1].map((num) => (
            <option key={num} value={num}>{"⭐".repeat(num)} ({num})</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Review</label>
        <textarea
          name="review"
          required
          rows={4}
          value={form.review}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          disabled={loading}
          className="flex-1 rounded-xl bg-blue-900 text-white font-bold py-3 hover:bg-blue-950 transition-all disabled:opacity-50"
        >
          {loading ? "Processing..." : editItem ? "Update Entry" : "Post Testimonial"}
        </button>

        {editItem && (
          <button
            type="button"
            onClick={clearEdit}
            className="px-6 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}