import dotenv from "dotenv";
import ConnnectDB  from "./db/dbConnection.js";

import app from "./app.js";


dotenv.config({
    path: "./.env",
});

ConnnectDB().then(()=>{
    app.listen(process.env.PORT || 5000,()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
    });

}).catch((error)=>{
    console.log(`Error connecting to the database: ${error.message}`);
    process.exit(1);
})




