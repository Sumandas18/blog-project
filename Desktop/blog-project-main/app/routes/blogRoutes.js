const express = require('express');
const router = express.Router();
const blogController = require('../controller/blogController');
const upload = require('../middleware/upload');
const { isAuthenticated } = require('../middleware/auth');

router.get('/', blogController.getAllBlogs);
router.get('/create', isAuthenticated, blogController.getCreateBlog);
router.post('/', isAuthenticated, upload.single('image'), blogController.createBlog);
router.get('/:id', blogController.getBlogById);
router.get('/edit/:id', isAuthenticated, blogController.getEditBlog);
router.put('/:id', isAuthenticated, upload.single('image'), blogController.updateBlog);
router.delete('/:id', isAuthenticated, blogController.deleteBlog);

// API endpoints
router.get('/api/blogs', blogController.apiGetAllBlogs);
router.get('/api/blogs/:id', blogController.apiGetBlogById);
router.post('/api/blogs', isAuthenticated, upload.single('image'), blogController.apiCreateBlog);
router.put('/api/blogs/:id', isAuthenticated, upload.single('image'), blogController.apiUpdateBlog);
router.delete('/api/blogs/:id', isAuthenticated, blogController.apiDeleteBlog);

module.exports = router;
