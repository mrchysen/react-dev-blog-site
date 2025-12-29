import fs from 'fs';
import path from 'path';

const postsFilePath = path.join(process.cwd(), 'data', 'posts.json');

export default function handler(req, res) {
  // Получить все посты
  if (req.method === 'GET') {
    try {
      const postsData = fs.readFileSync(postsFilePath, 'utf8');
      const posts = JSON.parse(postsData);

      posts.sort((a, b) => new Date(b.date) - new Date(a.date));
      
      res.status(200).json(posts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to read posts data' });
    }
  }
  // Добавить новый пост
  else if (req.method === 'POST') {
    try {
      const { title, date, text } = req.body;
      
      if (!title || !date || !text) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const postsData = fs.readFileSync(postsFilePath, 'utf8');
      const posts = JSON.parse(postsData);
      
      // Найти максимальный ID и увеличить на 1
      const maxId = posts.length > 0 ? Math.max(...posts.map(post => post.id)) : 0;
      const newPost = {
        id: maxId + 1,
        title,
        date,
        text
      };
      
      posts.push(newPost);
      
      fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), 'utf8');
      
      res.status(201).json(newPost);
    } catch (error) {
      res.status(500).json({ error: 'Failed to add post' });
    }
  }
  // Обновить пост
  else if (req.method === 'PUT') {
    try {
      const { id, title, date, text } = req.body;
      
      if (!id || !title || !date || !text) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const postsData = fs.readFileSync(postsFilePath, 'utf8');
      let posts = JSON.parse(postsData);
      
      const postIndex = posts.findIndex(post => post.id === parseInt(id));
      
      if (postIndex === -1) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      posts[postIndex] = { id: parseInt(id), title, date, text };
      
      fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), 'utf8');
      
      res.status(200).json(posts[postIndex]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update post' });
    }
  }
  // Удалить пост
  else if (req.method === 'DELETE') {
    try {
      const { id } = req.query;
      
      if (!id) {
        return res.status(400).json({ error: 'Missing post ID' });
      }

      const postsData = fs.readFileSync(postsFilePath, 'utf8');
      let posts = JSON.parse(postsData);
      
      posts = posts.filter(post => post.id !== parseInt(id));
      
      fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), 'utf8');
      
      res.status(200).json({ message: 'Post deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete post' });
    }
  }
  // Метод не поддерживается
  else {
    res.status(405).json({ error: 'Method not allowed' });
 }
}