const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost:27017/TM")
.then(()=> {console.log("MongoDB Connected")})
.catch(()=> {console.log("MongoDb Not Connected")})

module.exports = mongoose