"use client"

import { useState, useEffect } from "react"
import { Save, X, AlertCircle, ChevronDown } from "lucide-react"

// Predefined categories
const CATEGORIES = [
  "Technology",
  "Business",
  "Marketing",
  "Design",
  "Development",
  "News",
  "Announcements",
  "Updates",
  "Other",
]

const PostForm = ({ post, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: post?.title || "",
    description: post?.description || "",
    category: post?.category || "",
  })

  const [errors, setErrors] = useState({})
  const [isCustomCategory, setIsCustomCategory] = useState(false)
  const [customCategory, setCustomCategory] = useState("")

  useEffect(() => {
    if (post && post.category && !CATEGORIES.includes(post.category)) {
      setIsCustomCategory(true)
      setCustomCategory(post.category)
      setFormData((prev) => ({ ...prev, category: "Other" }))
    }
  }, [post])

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = "Title is required"
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters"
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required"
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters"
    }

    if (isCustomCategory && !customCategory.trim()) {
      newErrors.category = "Please enter a custom category"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      const finalCategory = isCustomCategory ? customCategory : formData.category
      onSave({ ...formData, category: finalCategory })
    }
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleCategoryChange = (value) => {
    setFormData((prev) => ({ ...prev, category: value }))
    setIsCustomCategory(value === "Other")
    if (value !== "Other") {
      setCustomCategory("")
    }
    if (errors.category) {
      setErrors((prev) => ({ ...prev, category: undefined }))
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
          <h2 className="text-3xl font-bold text-white mb-2">{post ? "Edit Post" : "Create New Post"}</h2>
          <p className="text-blue-100">
            {post ? "Update your existing content" : "Share your thoughts with the world"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Title Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Post Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all ${
                errors.title ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-blue-500"
              }`}
              placeholder="Enter an engaging title for your post..."
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.title}
              </p>
            )}
          </div>

          {/* Category Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
            <div className="relative">
              <select
                value={formData.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 appearance-none bg-white transition-all"
              >
                <option value="">Select a category...</option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={20}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>

            {isCustomCategory && (
              <div className="mt-3">
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all ${
                    errors.category ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-blue-500"
                  }`}
                  placeholder="Enter your custom category..."
                />
                {errors.category && (
                  <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.category}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={8}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 resize-vertical transition-all ${
                errors.description ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-blue-500"
              }`}
              placeholder="Write your post content here... Be creative and engaging!"
            />
            <div className="flex justify-between items-center mt-2">
              {errors.description ? (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.description}
                </p>
              ) : (
                <p className="text-gray-500 text-sm">{formData.description.length} characters</p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t border-gray-100">
            <button
              type="submit"
              className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Save size={20} />
              {post ? "Update Post" : "Create Post"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex items-center gap-3 px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              <X size={20} />
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostForm
