const authroutes=require("../routes/auth.routes");
const service=require("../services/auth.service")

function getIndexPage(req,res){
    console.log("this is the controller to show the index page");
    res.render("index");

}

function showlogin(req,res){
    console.log("this is the page to show only login");
    res.render("login",{
        error:null
    });
}

async function get_login_info(req,res){
    console.log("inside the controller to get login info");
    console.log(req.body);
    const login=await service.login_info_service(req.body.name,req.body.password,req.body.email);
    console.log(req.body.password);
    console.log(login);

    if(login){
        res.send("login successfull");
    }
    else{
        res.render("login",{
            error:"login unsuccessful"
        });
    }

}

function showSignup(req,res){
    res.render("signup",{
        error:null
    });
}

function signup(req,res){
    const name=req.body.name;
    const email=req.body.email;
    const password=req.body.password;

    const signup_service=service.signup_service(name,email,password);
    if(signup_service){
      res.redirect("/login");
    }
    else{
        res.render("signup",{
            error:"invlid email or password"
        })
    }

}

module.exports={
    getIndexPage,
    showlogin,
    get_login_info,
    showSignup,
    signup
}