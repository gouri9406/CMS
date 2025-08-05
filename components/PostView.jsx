"use client"

import { Calendar, Edit3, X, Tag } from "lucide-react"

const PostView = ({ post, onEdit, onBack }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getCategoryColor = (category) => {
    const colors = {
      Technology: "bg-blue-100 text-blue-800 border-blue-200",
      Business: "bg-purple-100 text-purple-800 border-purple-200",
      Marketing: "bg-pink-100 text-pink-800 border-pink-200",
      Design: "bg-indigo-100 text-indigo-800 border-indigo-200",
      Development: "bg-green-100 text-green-800 border-green-200",
      News: "bg-orange-100 text-orange-800 border-orange-200",
      Announcements: "bg-red-100 text-red-800 border-red-200",
      Updates: "bg-teal-100 text-teal-800 border-teal-200",
      Other: "bg-gray-100 text-gray-800 border-gray-200",
    }
    return colors[category] || colors["Other"]
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-8">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-medium border ${getCategoryColor(post.category || "Other")}`}
                >
                  <Tag size={14} className="inline mr-2" />
                  {post.category || "Uncategorized"}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-white mb-4 leading-tight">{post.title}</h1>
              <div className="flex items-center gap-6 text-indigo-100">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span className="text-sm">Created: {formatDate(post.createdAt)}</span>
                </div>
                {post.createdAt !== post.updatedAt && (
                  <div className="flex items-center gap-2">
                    <Edit3 size={16} />
                    <span className="text-sm">Updated: {formatDate(post.updatedAt)}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-3 ml-6">
              <button
                onClick={() => onEdit(post)}
                className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl font-medium transition-all backdrop-blur-sm"
              >
                <Edit3 size={18} />
                Edit Post
              </button>
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-all backdrop-blur-sm"
              >
                <X size={18} />
                Back
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="prose max-w-none">
            <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">{post.description}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostView
