const app=require("./app");
const AppDataSource = require("./config/db");


const PORT=process.env.PORT || 3000

AppDataSource.initialize()
    .then(() => {
        console.log(" Database Connected");

        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Database connection failed:", err);
    });