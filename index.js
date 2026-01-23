const express = require("express");
const app = express();
const path = require("path");
const cookieParser=require('cookie-parser')
const urlRoute = require("./routes/url");
const { connectToMongoDB } = require("./connect");
const URL = require("./models/url");
const {restrictToLoggedinUserOnly}=require('./middlewares/auth')
const PORT = 3001;
const userRoute=require('./routes/user')
const staticRoute=require('./routes/staticRouter')
connectToMongoDB("mongodb://127.0.0.1:27017/short-url").then(() =>
  console.log("Mongodb connected")
);
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));//vIEWS KAHAN PADE H  WO BTA DO

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());

app.use("/",staticRoute);
app.get('/test', async (req,res)=>{
  const allurls=await URL.find({});
  return res.render('home',{
  urls:allurls,
  });
  

})

app.use("/url", restrictToLoggedinUserOnly, urlRoute);
app.use('/user',userRoute)
// app.get("/:shortId", async (req, res) => {
//   const shortId = req.params.shortId;
//   const entry = await URL.findOneAndUpdate(
//     {
//       shortId,
//     },
//     {
//       $push: {
//         visitHistory: {timestamp: Date.now()},
//       },
//     }
//   );
//   res.redirect(entry.redirectURL);
// });



app.listen(PORT, () => console.log(`Server started at port ${PORT}`));
