const express = require('express');
const router = express.Router();
const postsController = require('../controllers/postController');

router.get('/', postsController.index);
router.get('/posts/new', postsController.newPost);
router.post('/posts', postsController.create);
router.get('/posts/:id', postsController.show);
router.get('/posts/:id/edit', postsController.edit);
router.post('/posts/:id/update', postsController.update);
router.post('/posts/:id/delete', postsController.delete);

module.exports = router;
