const { create } = require("node:domain");
const controller=require("../controller/auth.controller")
const AppDataSource = require("../config/db");
const User = require("../entities/User");
const repo = AppDataSource.getRepository(User);


 function login_info_service(password,email){
    console.log("inside the service to get the login info");
    const hardcode_password=12345;
    if(hardcode_password==password){
        return true;
    }
    else{
        
        return false;
    }
    
}

async function signup_service(name,email,password){
    const hardcoded_password="12345";
    const hardcoded_email="yashvikaushik2525@gmail.com";
    if(password==hardcoded_password || email==hardcoded_email){
        return false;
    }
    else{

        const user=await repo.create({
         name,
         email,
         password
        })
        await repo.save(user);
        console.log("user saved successfully");
        return true;
    }

}

module.exports={
    login_info_service,
    signup_service
}