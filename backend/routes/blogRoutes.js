const express = require('express')
const { getBlogs, addBlog, getBlog, updateBlog, removeBlog } = require('../controller/blogController')

const router = express.Router()

// METHOD : GET
// ACCESS : PUBLIC
// ENDPOINT : /api/blog
//DESC : GET ALL BLOGS
router.get("/", getBlogs )

// METHOD : POST
// ACCESS : PUBLIC
// ENDPOINT : /api/blog
//DESC : CREATE BLOGS
router.post("/", addBlog)

// METHOD : GET
// ACCESS : PUBLIC
// ENDPOINT : /api/blog/:id
//DESC : GET SINGLE BLOG
router.get("/:id", getBlog )


// METHOD : PUT
// ACCESS : PUBLIC
// ENDPOINT : /api/blog/:id
//DESC : UPDATE BLOG
router.put("/:id",updateBlog)

// METHOD : DELETE
// ACCESS : PUBLIC
// ENDPOINT : /api/blog/:id
//DESC : REMOVE BLOG
router.delete("/:id", removeBlog)

 
module.exports = router