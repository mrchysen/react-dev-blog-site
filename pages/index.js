import { useState, useEffect } from 'react';
import AboutAuthor from '../components/AboutAuthor';
import ContactInfo from '../components/ContactInfo';
import FeedbackForm from '../components/FeedbackForm';
import Layout from '../components/Layout';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  if (loading) return <Layout title="Home"><div className="container mt-4"><div className="alert alert-info">Загрузка постов...</div></div></Layout>;
  if (error) return <Layout title="Home"><div className="container mt-4"><div className="alert alert-danger">Ошибка: {error}</div></div></Layout>;

  return (
    <Layout title="Home">
      <main className="container">
        <AboutAuthor />
        <ContactInfo />

        {/* Посты */}
        <section className="mb-1">
          <h2 className="text-center mb-4">✍️ Посты</h2>
          <div className="row g-4" id="posts">
            {posts.length === 0 ? (
              <p className="text-center">Постов пока нет.</p>
            ) : (
              posts.map(post => (
                <div key={post.id} className="col-12 mb-2">
                  <div className="card">
                    <div className="card-body">
                      <h2 className="card-title">{post.title}</h2>
                      <p className="text-muted">{post.date}</p>
                      <p className="card-text">{post.text}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <FeedbackForm />
      </main>
    </Layout>
  );
}