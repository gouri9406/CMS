"use client"

import { Edit3, Trash2, Eye, Calendar, Tag } from "lucide-react"

const PostCard = ({ post, onEdit, onDelete, onView }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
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
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 leading-tight">{post.title}</h3>
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(post.category || "Other")}`}
              >
                <Tag size={12} className="inline mr-1" />
                {post.category || "Uncategorized"}
              </span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">{post.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-xs text-gray-500 gap-1">
            <Calendar size={12} />
            <span>{formatDate(post.updatedAt)}</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onView(post)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors group relative"
              title="View Full Post"
            >
              <Eye size={16} />
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                View Full Post
              </span>
            </button>
            <button
              onClick={() => onEdit(post)}
              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors group relative"
              title="Edit Post"
            >
              <Edit3 size={16} />
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                Edit
              </span>
            </button>
            <button
              onClick={() => onDelete(post.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors group relative"
              title="Delete Post"
            >
              <Trash2 size={16} />
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                Delete
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostCard
