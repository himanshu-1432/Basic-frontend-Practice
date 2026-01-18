

const dotenv = require("dotenv");
dotenv.config({path:"./config.env"});

const mongoose = require("mongoose");

const DB_URL = process.env.DB_URL.replace("<db_password>","hUnn654321")
console.log(DB_URL);

mongoose.connect(DB_URL,{
  useNewUrlParser: true,
  useCreateIndex: true,
  useFindAndModify: false
}).then(()=>{console.log("DB connected!!")});


const app = require("./app");

app.listen(5000, () => {
  console.log('Server Started!!!!');
}); 
