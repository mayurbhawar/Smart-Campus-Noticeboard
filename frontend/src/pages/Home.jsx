import { useState, useEffect } from 'react'
import axios from 'axios'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async (keyword = '') => {
    setLoading(true)
    try {
      const url = keyword 
        ? `/api/posts/search?keyword=${keyword}&page=0&size=20`
        : '/api/posts?page=0&size=20'
      const res = await axios.get(url)
      setPosts(res.data.content || res.data)
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchPosts(search)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Campus Announcements</h1>
        <p className="text-gray-600">Stay updated with the latest campus news and events</p>
      </div>

      <form onSubmit={handleSearch} className="mb-8 flex justify-center">
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700">
          Search
        </button>
      </form>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid gap-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-2">
                {post.pinned && (
                  <span className="bg-yellow-400 text-yellow-800 text-xs px-2 py-1 rounded">Pinned</span>
                )}
                {post.category && (
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{post.category.name}</span>
                )}
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h2>
              <p className="text-gray-600 mb-4">{post.content.substring(0, 200)}...</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>By {post.author?.fullName || post.author?.username}</span>
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
              {post.tags && post.tags.length > 0 && (
                <div className="mt-3 flex gap-2">
                  {post.tags.map((tag, i) => (
                    <span key={i} className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
          {posts.length === 0 && (
            <div className="text-center py-8 text-gray-500">No posts found</div>
          )}
        </div>
      )}
    </div>
  )
}