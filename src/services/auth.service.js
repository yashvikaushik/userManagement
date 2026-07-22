const { create } = require("node:domain");
const controller=require("../controller/auth.controller")
const AppDataSource = require("../config/db");
const User = require("../entities/User");
const repo = AppDataSource.getRepository(User);
const bcrypt=require("bcrypt");

const saltRounds=10;


 async function login_info_service(name,password,email){
    console.log("inside the service to get the login info :",password);
    const existing = await repo.findOne({
        where: {
            email:email
        }
    });

    if(existing){
        console.log(existing.password);
        console.log(password);
        const isMatch=await bcrypt.compare(password,existing.password);
        console.log("password matched? :",isMatch)
        return isMatch;
    }
    else{
        
        return false;
    }
    
}

async function signup_service(name,email,password){
    
   const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log(hashedPassword);

    const existingUser = await repo.findOne({
        where: {
            email: email
        }
    });

    console.log("checking if user exists or not :",existingUser);
    if(existingUser){
        
        return false;
    }
    else{
        console.log("creating new user on signup")
        password=hashedPassword;
        const user=await repo.create({
         name,
         email,
         password
        })
        await repo.save(user);
        console.log("new user saved after signup");
        console.log("user saved successfully");
        return true;
    }

    

}

module.exports={
    login_info_service,
    signup_service
}