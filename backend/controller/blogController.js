const Blog = require("../models/blogModel")

 const getBlogs = async (req,res) => {

  const blogs = await Blog.find()

  if (!blogs){
    res.status(404)
    res.json({
      message : "blogs not found"
    })
  }
  res.status(200)
  res.json(blogs)
}


const getBlog = async (req,res) => {

  let blogId = req.params.id


  const blog = await Blog.findById(blogId)

  if (!blog){
    res.status(404)
    res.json({
      message : "blog not found"
    })
  }
  res.status(200)
  res.json(blog)
}



const addBlog = async (req,res) =>{
  
  const {title , description , author , pages , isPublished } = req.body

  if(!title || !description || !author || !pages || !isPublished){
    res.status(409)
    res.json({
      message : "Please Fill All Details!"
    })
  }
const blog = await Blog.create({
  title,
  description,
  author,
  pages,
  isPublished
})

  if(!blog){
    res.status(400)
    res.json({
      message : "Blog Not Created!"
    })
  }

  res.status(201).json(blog)
  
  
}

   

const updateBlog = async (req,res) =>{
 let blogId = req.params.id

 let updatedBlog = await Blog.findByIdAndUpdate(blogId , req.body , {new : true})


 if (!updatedBlog) {
        res.status(409)
        throw new Error("Blog Not Updated")
    }

    res.status(200)
    res.json(updatedBlog)
  }


 const removeBlog = async (req, res) => {

    let blogId = req.params.id

    await Blog.findByIdAndDelete(blogId)

    res.status(200)
    res.json({
        _id: blogId,
        message: "Blog Deleted!!"
    })
  }


 

module.exports = { getBlog, getBlogs, addBlog, updateBlog, removeBlog }



