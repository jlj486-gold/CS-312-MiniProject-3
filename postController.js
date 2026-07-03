const db = require('../db');

const index = (req, res) => {
  db.all('SELECT * FROM posts ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      return res.status(500).send('Database error');
    }
    res.render('index', { title: 'Blog', posts: rows });
  });
};

const show = (req, res) => {
  db.get('SELECT * FROM posts WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).send('Database error');
    }
    if (!row) {
      return res.status(404).render('404', { title: 'Not Found' });
    }
    res.render('show', { title: row.title, post: row });
  });
};

const newPost = (req, res) => {
  res.render('new', { title: 'New Post', error: null, post: {} });
};

const create = (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.render('new', {
      title: 'New Post',
      error: 'Title and content are required.',
      post: { title, content }
    });
  }

  db.run('INSERT INTO posts (title, content) VALUES (?, ?)', [title, content], function (err) {
    if (err) {
      return res.status(500).send('Database error');
    }
    res.redirect(`/posts/${this.lastID}`);
  });
};

const edit = (req, res) => {
  db.get('SELECT * FROM posts WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).send('Database error');
    }
    if (!row) {
      return res.status(404).render('404', { title: 'Not Found' });
    }
    res.render('edit', { title: `Edit ${row.title}`, post: row, error: null });
  });
};

const update = (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.redirect(`/posts/${req.params.id}/edit`);
  }

  db.run(
    'UPDATE posts SET title = ?, content = ? WHERE id = ?',
    [title, content, req.params.id],
    (err) => {
      if (err) {
        return res.status(500).send('Database error');
      }
      res.redirect(`/posts/${req.params.id}`);
    }
  );
};

const deletePost = (req, res) => {
  db.run('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
    if (err) {
      return res.status(500).send('Database error');
    }
    res.redirect('/');
  });
};

module.exports = {
  index,
  show,
  newPost,
  create,
  edit,
  update,
  delete: deletePost
};
