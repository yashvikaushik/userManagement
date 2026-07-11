const controller=require("../controller/auth.controller")

function login_info_service(password){
    console.log("inside the service to get the login info");
    const hardcode_password=12345;
    if(hardcode_password==password){
        return true;
    }
    else{
        return false;
    }
    
}

function signup_service(name,email,password){
    const hardcoded_password="12345";
    const hardcoded_email="yashvikaushik2525@gmail.com";
    if(password==hardcoded_password || email==hardcoded_email){
        return false;
    }
    else{
        return true;
    }

}

module.exports={
    login_info_service,
    signup_service
}