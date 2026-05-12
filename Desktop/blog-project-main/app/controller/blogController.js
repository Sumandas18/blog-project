const Blog = require('../model/Blog');
const fs = require('fs');
const path = require('path');

exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ isDeleted: false }).populate('author', 'name');
        res.render('blogs/index', { title: 'All Blogs', blogs });
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/');
    }
};

exports.getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findOne({ _id: req.params.id, isDeleted: false }).populate('author', 'name profileImage');
        if (!blog) {
            req.flash('error', 'Blog not found');
            return res.redirect('/blogs');
        }
        res.render('blogs/view', { title: blog.title, blog });
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/blogs');
    }
};

exports.getCreateBlog = (req, res) => {
    res.render('blogs/create', { title: 'Create Blog' });
};

exports.createBlog = async (req, res) => {
    try {
        const { title, content } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : null;

        const blog = new Blog({
            title,
            content,
            image,
            author: req.session.user.id
        });

        await blog.save();
        req.flash('success', 'Blog created successfully');
        res.redirect('/blogs');
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/blogs/create');
    }
};

exports.getEditBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog || (blog.author.toString() !== req.session.user.id && req.session.user.role !== 'admin')) {
            req.flash('error', 'Unauthorized or Blog not found');
            return res.redirect('/blogs');
        }
        res.render('blogs/edit', { title: 'Edit Blog', blog });
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/blogs');
    }
};

exports.updateBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog || (blog.author.toString() !== req.session.user.id && req.session.user.role !== 'admin')) {
            req.flash('error', 'Unauthorized');
            return res.redirect('/blogs');
        }

        const { title, content } = req.body;
        if (req.file) {
            if (blog.image) {
                const oldImagePath = path.join(__dirname, '../../public', blog.image);
                if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
            }
            blog.image = `/uploads/${req.file.filename}`;
        }

        blog.title = title;
        blog.content = content;
        await blog.save();

        req.flash('success', 'Blog updated successfully');
        res.redirect(`/blogs/${blog._id}`);
    } catch (error) {
        req.flash('error', error.message);
        res.redirect(`/blogs/edit/${req.params.id}`);
    }
};

exports.deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            req.flash('error', 'Blog not found');
            return res.redirect('/blogs');
        }

        if (req.session.user.role === 'admin') {
            // Hard delete
            if (blog.image) {
                const imagePath = path.join(__dirname, '../../public', blog.image);
                if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
            }
            await Blog.findByIdAndDelete(req.params.id);
            req.flash('success', 'Blog hard deleted by Admin');
        } else if (blog.author.toString() === req.session.user.id) {
            // Soft delete
            blog.isDeleted = true;
            await blog.save();
            req.flash('success', 'Blog soft deleted');
        } else {
            req.flash('error', 'Unauthorized');
        }
        res.redirect('/blogs');
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/blogs');
    }
};

// API equivalents
exports.apiGetAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ isDeleted: false }).populate('author', 'name');
        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.apiGetBlogById = async (req, res) => {
    try {
        const blog = await Blog.findOne({ _id: req.params.id, isDeleted: false }).populate('author', 'name');
        res.status(200).json(blog);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.apiCreateBlog = async (req, res) => {
    try {
        const { title, content } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : null;
        const blog = new Blog({ title, content, image, author: req.session.user.id });
        await blog.save();
        res.status(201).json(blog);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.apiUpdateBlog = async (req, res) => {
    // Similar logic as updateBlog but returns JSON
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog || (blog.author.toString() !== req.session.user.id && req.session.user.role !== 'admin')) {
            return res.status(403).json({ error: 'Unauthorized' });
        }
        const { title, content } = req.body;
        if (req.file) {
            if (blog.image) {
                const oldImagePath = path.join(__dirname, '../../public', blog.image);
                if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
            }
            blog.image = `/uploads/${req.file.filename}`;
        }
        blog.title = title;
        blog.content = content;
        await blog.save();
        res.status(200).json(blog);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.apiDeleteBlog = async (req, res) => {
    // Similar logic as deleteBlog but returns JSON
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ error: 'Blog not found' });
        if (req.session.user.role === 'admin') {
            if (blog.image) {
                const imagePath = path.join(__dirname, '../../public', blog.image);
                if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
            }
            await Blog.findByIdAndDelete(req.params.id);
        } else if (blog.author.toString() === req.session.user.id) {
            blog.isDeleted = true;
            await blog.save();
        } else {
            return res.status(403).json({ error: 'Unauthorized' });
        }
        res.status(200).json({ message: 'Blog deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
