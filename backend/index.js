const express = require('express')
const connectDB = require('./config/dbConfig.js')

require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000

//DB CONNECTED:

connectDB()

//Body-Parser:
app.use(express.json())
app.use(express.urlencoded())



app.get('/', (req, res) => {
  res.json({
    message : "welcome to blog API"
  })
})

// Blog Routes:
app.use("/api/blog" , require("./routes/blogRoutes.js"))




app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})