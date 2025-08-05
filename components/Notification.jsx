"use client"

import { useEffect } from "react"
import { CheckCircle, AlertCircle, X } from "lucide-react"

const Notification = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed top-6 right-6 z-50 animate-slide-in">
      <div
        className={`p-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[300px] ${
          type === "success"
            ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white"
            : "bg-gradient-to-r from-red-500 to-pink-600 text-white"
        }`}
      >
        <div className="flex-shrink-0">
          {type === "success" ? (
            <CheckCircle size={24} className="drop-shadow-sm" />
          ) : (
            <AlertCircle size={24} className="drop-shadow-sm" />
          )}
        </div>
        <span className="font-medium flex-1">{message}</span>
        <button onClick={onClose} className="flex-shrink-0 hover:bg-white/20 rounded-lg p-1 transition-colors">
          <X size={18} />
        </button>
      </div>
    </div>
  )
}

export default Notification
