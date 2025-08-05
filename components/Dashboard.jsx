"use client"

import { useState } from "react"
import { Plus, List, Search, ChevronDown } from "lucide-react"
import PostCard from "./PostCard"

const Dashboard = ({ posts, onCreateNew, onEdit, onDelete, onView }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getUniqueCategories = () => {
    const categories = posts.map((post) => post.category || "Uncategorized")
    return [...new Set(categories)].sort()
  }

  return (
    <div>
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl p-8 mb-8 text-white">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">Content Management System</h1>
            <p className="text-blue-100 text-lg">Manage your blog posts and announcements with ease</p>
            <div className="flex items-center gap-6 mt-4 text-blue-100">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>{posts.length} Total Posts</span>
              </div>
            </div>
          </div>
          <button
            onClick={onCreateNew}
            className="flex items-center gap-3 px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl font-semibold transition-all transform hover:scale-105"
          >
            <Plus size={24} />
            Create New Post
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      {posts.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search posts by title or content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            <div className="relative min-w-[200px]">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 appearance-none bg-white transition-all"
              >
                <option value="">All Categories</option>
                {getUniqueCategories().map((category) => (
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
          </div>
          {(searchTerm || selectedCategory) && (
            <div className="mt-4 text-sm text-gray-600">
              Showing {filteredPosts.length} of {posts.length} posts
              {searchTerm && <span> matching "{searchTerm}"</span>}
              {selectedCategory && <span> in "{selectedCategory}"</span>}
            </div>
          )}
        </div>
      )}

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <List size={48} className="text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              {posts.length === 0 ? "No posts yet" : "No posts found"}
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {posts.length === 0
                ? "Create your first post to get started with your content management journey"
                : "Try adjusting your search terms or filters to find what you're looking for"}
            </p>
            {posts.length === 0 && (
              <button
                onClick={onCreateNew}
                className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg mx-auto"
              >
                <Plus size={20} />
                Create Your First Post
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} onEdit={onEdit} onDelete={onDelete} onView={onView} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard
