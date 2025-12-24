const express = require("express");
const {handleGenerateNewShortURL,handleGetAnalytics} =  require("../controllers/url");

const router = express.Router();
console.log("handler=",handleGenerateNewShortURL);
router.post("/",handleGenerateNewShortURL);
router.get("/analytics/:shortId", handleGetAnalytics);
module.exports=router;