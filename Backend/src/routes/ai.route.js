const express=require("express")
const getresponse=require("../controllers/ai.controllers.js")
const router=express.Router();
router.route("/get-review").post(getresponse);
module.exports=router;