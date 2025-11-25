const express = require('express')
const app = express()
const port = process.env.PORT || 4000
const cors = require('cors');
const router = require('./Routes/taskRoutes.js');
require("./Database/db")
require('dotenv').config();

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended : true}))
 
app.use("/api/task", router)



app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))