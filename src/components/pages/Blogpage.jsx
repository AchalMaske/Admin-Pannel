import React, { useState } from "react";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState({
    image: "",
    author: "",
    title: "",
    date: "",
    content: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updated = [...blogs];
      updated[editIndex] = formData;
      setBlogs(updated);
      setEditIndex(null);
    } else {
      setBlogs([formData, ...blogs]);
    }
    setFormData({ image: "", author: "", title: "", date: "", content: "" });
  };

  const handleDelete = (index) => {
    setBlogs(blogs.filter((_, i) => i !== index));
    if (editIndex === index) {
      setEditIndex(null);
      setFormData({ image: "", author: "", title: "", date: "", content: "" });
    }
  };

  const handleEdit = (index) => {
    setFormData(blogs[index]);
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditIndex(null);
    setFormData({ image: "", author: "", title: "", date: "", content: "" });
  };

  const formatDate = (d) => {
    if (!d) return "";
    const [y, m, day] = d.split("-");
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${months[parseInt(m) - 1]} ${parseInt(day)}, ${y}`;
  };

  const totalWords = blogs.reduce(
    (acc, b) => acc + (b.content ? b.content.split(" ").filter(Boolean).length : 0),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-7">

        {/* ── Sidebar ── */}
        <aside className="flex flex-col gap-5">

          {/* Branding */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <h1 className="text-2xl font-semibold text-gray-800">
              Blog <span className="text-blue-500">Studio</span>
            </h1>
            <p className="text-sm text-gray-400 mt-1">Write, manage, and publish your stories</p>
          </div>

          {/* Stats */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-[11px] font-medium uppercase tracking-widest text-gray-400 mb-1">Total posts</p>
              <p className="text-3xl font-semibold text-blue-500">{blogs.length}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-[11px] font-medium uppercase tracking-widest text-gray-400 mb-1">Total words</p>
              <p className="text-3xl font-semibold text-gray-700">{totalWords.toLocaleString()}</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
              {editIndex !== null ? "Edit post" : "New post"}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-widest text-gray-400 mb-1">Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Post title..."
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-widest text-gray-400 mb-1">Author</label>
                  <input
                    type="text"
                    name="author"
                    placeholder="Your name"
                    value={formData.author}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-widest text-gray-400 mb-1">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-widest text-gray-400 mb-1">Image URL</label>
                <input
                  type="text"
                  name="image"
                  placeholder="https://..."
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-widest text-gray-400 mb-1">Discription</label>
                <textarea
                  name="content"
                  placeholder="Write your story..."
                  value={formData.content}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 active:scale-[0.98] text-white font-medium py-3 rounded-xl text-sm transition-all"
              >
                {editIndex !== null ? "Update post" : "Publish post"}
              </button>

              {editIndex !== null && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="w-full border border-gray-200 text-gray-500 hover:bg-gray-50 font-medium py-2.5 rounded-xl text-sm transition"
                >
                  Cancel
                </button>
              )}
            </form>
          </div>
        </aside>

        {/* ── Main ── */}
        <main>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-gray-800">Published posts</h2>
            <span className="text-xs text-gray-400 bg-white border border-gray-100 px-3 py-1.5 rounded-full shadow-sm">
              {blogs.length} {blogs.length === 1 ? "post" : "posts"}
            </span>
          </div>

          {blogs.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center py-20 text-center">
              <div className="text-3xl mb-3">✦</div>
              <p className="text-gray-500 font-medium">No posts published yet</p>
              <p className="text-gray-400 text-sm mt-1">Use the form on the left to create your first story</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {blogs.map((blog, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-200 flex flex-col"
                >
                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt=""
                      className="h-44 w-full object-cover"
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  ) : (
                    <div className="h-44 bg-gray-50 flex items-center justify-center text-gray-300 text-sm">
                      No image
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">
                        {blog.author || "Anonymous"}
                      </span>
                      <span className="text-[11px] text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full">
                        {formatDate(blog.date)}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-gray-800 mb-2 leading-snug">
                      {blog.title || "Untitled post"}
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">
                      {blog.content}
                    </p>

                    {/* Actions */}
                    <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">

                      {/* ✅ Green Edit Button */}
                      <button
                        onClick={() => handleEdit(index)}
                        className="flex-1 text-sm font-medium text-white bg-green-500 hover:bg-green-600 active:scale-[0.98] py-2 rounded-xl transition-all"
                      >
                        Edit
                      </button>

                      {/* 🔴 Red Delete Button */}
                      <button
                        onClick={() => handleDelete(index)}
                        className="flex-1 text-sm font-medium text-white bg-red-500 hover:bg-red-600 active:scale-[0.98] py-2 rounded-xl transition-all"
                      >
                        Delete
                      </button>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Blog;