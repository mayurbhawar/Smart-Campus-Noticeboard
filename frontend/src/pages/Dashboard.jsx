import { useState, useEffect } from 'react'
import axios from 'axios'

export default function Dashboard({ token }) {
  const [posts, setPosts] = useState([])
  const [form, setForm] = useState({ title: '', content: '', categoryId: '', tags: '' })
  const [categories, setCategories] = useState([])
  const [subscribedCategories, setSubscribedCategories] = useState([])

  useEffect(() => {
    fetchPosts()
    fetchCategories()
    fetchSubscriptions()
  }, [])

  const fetchPosts = async () => {
    try {
      const res = await axios.get('/api/posts?page=0&size=20', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setPosts(res.data.content || res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchCategories = async () => {
    try {
      const res = await axios.get('/api/categories')
      setCategories(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchSubscriptions = async () => {
    try {
      const res = await axios.get('/api/subscriptions', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSubscribedCategories(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const tags = form.tags.split(',').map(t => t.trim()).filter(t => t)
      await axios.post('/api/posts', { ...form, tags }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setForm({ title: '', content: '', categoryId: '', tags: '' })
      fetchPosts()
    } catch (err) {
      alert('Failed to create post')
    }
  }

  const handleSubscribe = async (categoryId) => {
    try {
      await axios.post(`/api/subscriptions/${categoryId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchSubscriptions()
    } catch (err) {
      alert('Already subscribed or error')
    }
  }

  const handleUnsubscribe = async (categoryId) => {
    try {
      await axios.delete(`/api/subscriptions/${categoryId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchSubscriptions()
    } catch (err) {
      alert('Error unsubscribing')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Create New Post</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="mb-4">
                <textarea
                  placeholder="Content"
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
                  required
                />
              </div>
              <div className="mb-4">
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Tags (comma separated)"
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                Post Announcement
              </button>
            </form>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Posts</h2>
            {posts.map(post => (
              <div key={post.id} className="border-b py-4 last:border-0">
                <h3 className="font-semibold">{post.title}</h3>
                <p className="text-gray-600 text-sm">{post.content.substring(0, 100)}...</p>
                <div className="text-xs text-gray-500 mt-2">
                  {post.views} views | {new Date(post.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Categories</h2>
            <div className="space-y-2">
              {categories.map(cat => {
                const isSubscribed = subscribedCategories.some(s => s.id === cat.id)
                return (
                  <div key={cat.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span>{cat.name}</span>
                    {isSubscribed ? (
                      <button onClick={() => handleUnsubscribe(cat.id)} className="text-red-500 text-sm">Unsubscribe</button>
                    ) : (
                      <button onClick={() => handleSubscribe(cat.id)} className="text-blue-500 text-sm">Subscribe</button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}