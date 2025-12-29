import { useState, useEffect } from 'react';
import Layout from '../../../components/Layout';

export default function AdminPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [creatingPost, setCreatingPost] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    date: '',
    text: ''
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deletePost = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот пост?')) {
      try {
        const response = await fetch(`/api/posts?id=${id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          setPosts(posts.filter(post => post.id !== id));
        } else {
          throw new Error('Failed to delete post');
        }
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const startEditing = (post) => {
    setEditingPost({ ...post });
  };

  const cancelEditing = () => {
    setEditingPost(null);
  };

  const updatePost = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/posts', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editingPost),
      });
      
      if (response.ok) {
        setPosts(posts.map(post => post.id === editingPost.id ? editingPost : post));
        setEditingPost(null);
      } else {
        throw new Error('Failed to update post');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingPost(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNewPostChange = (e) => {
    const { name, value } = e.target;
    setNewPost(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const createNewPost = () => {
    setCreatingPost(true);
    setNewPost({
      title: '',
      date: '',
      text: ''
    });
  };

  const cancelNewPost = () => {
    setCreatingPost(false);
  };

  const saveNewPost = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPost),
      });
      
      if (response.ok) {
        const createdPost = await response.json();
        setPosts([...posts, createdPost]);
        setCreatingPost(false);
        setNewPost({
          title: '',
          date: '',
          text: ''
        });
      } else {
        throw new Error('Failed to create post');
      }
    } catch (err) {
      setError(err.message);
    }
 };

  if (loading) return <Layout title="Admin Posts"><div className="container mt-4"><div className="alert alert-info">Загрузка постов...</div></div></Layout>;
  if (error) return <Layout title="Admin Posts"><div className="container mt-4"><div className="alert alert-danger">Ошибка: {error}</div></div></Layout>;

 return (
    <Layout title="Admin Posts">
      <div className="container">
        <h1 className="mb-4">Админка постов</h1>
        <div className="mb-4">
          <a href="/" className="btn btn-secondary me-2">← На главную</a>
          <button
            className="btn btn-success"
            onClick={createNewPost}
            disabled={creatingPost}
          >
            Добавить пост
          </button>
        </div>
        
        {creatingPost && (
          <div className="card mb-4">
            <div className="card-body">
              <h2 className="card-title">
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={newPost.title}
                  onChange={handleNewPostChange}
                  placeholder="Заголовок"
                />
              </h2>
              <div className="mb-3">
                <label className="form-label">Дата:</label>
                <input
                  type="date"
                  className="form-control"
                  name="date"
                  value={newPost.date}
                  onChange={handleNewPostChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Текст:</label>
                <textarea
                  className="form-control"
                  name="text"
                  value={newPost.text}
                  onChange={handleNewPostChange}
                  rows="4"
                  placeholder="Текст поста"
                ></textarea>
              </div>
              <div className="d-flex gap-2">
                <button
                  className="btn btn-success"
                  onClick={saveNewPost}
                >
                  Сохранить
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={cancelNewPost}
                >
                  Отмена
                </button>
              </div>
            </div>
          </div>
        )}
        
        {posts.length === 0 && !creatingPost ? (
          <p>Постов пока нет.</p>
        ) : (
          <div className="row">
            {posts.map(post => (
              <div key={post.id} className="col-12 mb-4">
                {editingPost && editingPost.id === post.id ? (
                  <div className="card">
                    <div className="card-body">
                      <h2 className="card-title">
                        <input
                          type="text"
                          className="form-control"
                          name="title"
                          value={editingPost.title}
                          onChange={handleChange}
                        />
                      </h2>
                      <div className="mb-3">
                        <label className="form-label">Дата:</label>
                        <input
                          type="date"
                          className="form-control"
                          name="date"
                          value={editingPost.date}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Текст:</label>
                        <textarea
                          className="form-control"
                          name="text"
                          value={editingPost.text}
                          onChange={handleChange}
                          rows="4"
                        ></textarea>
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-success"
                          onClick={updatePost}
                        >
                          Сохранить
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={cancelEditing}
                        >
                          Отмена
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="card">
                    <div className="card-body">
                      <h2 className="card-title">{post.title}</h2>
                      <p className="text-muted">{post.date}</p>
                      <p className="card-text">{post.text}</p>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-warning"
                          onClick={() => startEditing(post)}
                        >
                          Редактировать
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => deletePost(post.id)}
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}