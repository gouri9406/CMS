"use client"

import { useState } from "react"
import Dashboard from "./components/Dashboard"
import PostForm from "./components/PostForm"
import PostView from "./components/PostView"
import Notification from "./components/Notification"
import DeleteModal from "./components/DeleteModal"
import useLocalStorage from "./hooks/useLocalStorage"

// Main App Component
export default function App() {
  const [posts, setPosts] = useLocalStorage("cms-posts", [])
  const [currentView, setCurrentView] = useState("dashboard")
  const [selectedPost, setSelectedPost] = useState(null)
  const [notification, setNotification] = useState(null)
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    postId: "",
    postTitle: "",
  })

  const generateId = () => Date.now().toString()

  const showNotification = (message, type) => {
    setNotification({ message, type })
  }

  const handleCreatePost = (formData) => {
    const newPost = {
      id: generateId(),
      ...formData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setPosts([newPost, ...posts])
    setCurrentView("dashboard")
    showNotification("🎉 Post created successfully!", "success")
  }

  const handleUpdatePost = (formData) => {
    if (!selectedPost) return

    const updatedPost = {
      ...selectedPost,
      ...formData,
      updatedAt: new Date().toISOString(),
    }

    setPosts(posts.map((post) => (post.id === selectedPost.id ? updatedPost : post)))
    setCurrentView("dashboard")
    setSelectedPost(null)
    showNotification("✅ Post updated successfully!", "success")
  }

  const handleDeletePost = (id) => {
    const post = posts.find((p) => p.id === id)
    if (post) {
      setDeleteModal({
        isOpen: true,
        postId: id,
        postTitle: post.title,
      })
    }
  }

  const confirmDelete = () => {
    setPosts(posts.filter((post) => post.id !== deleteModal.postId))
    setDeleteModal({ isOpen: false, postId: "", postTitle: "" })
    showNotification("🗑️ Post deleted successfully!", "success")
  }

  const handleEditPost = (post) => {
    setSelectedPost(post)
    setCurrentView("edit")
  }

  const handleViewPost = (post) => {
    setSelectedPost(post)
    setCurrentView("view")
  }

  const handleCancel = () => {
    setCurrentView("dashboard")
    setSelectedPost(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {currentView === "dashboard" && (
          <Dashboard
            posts={posts}
            onCreateNew={() => setCurrentView("create")}
            onEdit={handleEditPost}
            onDelete={handleDeletePost}
            onView={handleViewPost}
          />
        )}

        {currentView === "create" && <PostForm onSave={handleCreatePost} onCancel={handleCancel} />}

        {currentView === "edit" && selectedPost && (
          <PostForm post={selectedPost} onSave={handleUpdatePost} onCancel={handleCancel} />
        )}

        {currentView === "view" && selectedPost && (
          <PostView post={selectedPost} onEdit={handleEditPost} onBack={handleCancel} />
        )}
      </div>

      {notification && (
        <Notification message={notification.message} type={notification.type} onClose={() => setNotification(null)} />
      )}

      <DeleteModal
        isOpen={deleteModal.isOpen}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModal({ isOpen: false, postId: "", postTitle: "" })}
        postTitle={deleteModal.postTitle}
      />
    </div>
  )
}
