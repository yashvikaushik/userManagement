const express=require("express");
const app=express();
const router=express.Router();
const controller=require("../controller/auth.controller")


router.get("/",controller.getIndexPage);


router.get("/login",controller.showlogin);
router.post("/login",controller.get_login_info);


router.get("/signup",controller.showSignup);
router.post("/signup",controller.signup);


module.exports=router;