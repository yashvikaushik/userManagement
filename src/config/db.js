require("reflect-metadata")
const { DataSource } =require("typeorm");
const User  =require("../entities/User");


 const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "root@123",
    database: "user_management",
    synchronize: true,
    logging: true,
    entities: [User],
    migrations: [],
    subscribers: [],
})

module.exports=AppDataSource