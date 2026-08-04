import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// cors policy handle here 
app.use(cors({
    origin: process.env.ORIGIN || "*",
    methods: ["GET", "POST", "PUT", "DELETE","PATCH"],
    credentials: true,
}))



// some middlewares expres js


app.use(express.json()); // this is for parsing application/json

app.use(express.urlencoded({ extended: true })); // this is for parsing application/x-www-form-urlencoded
app.use(express.static("public")); // this is for serving static files\

app.use(cookieParser()); // this is for parsing cookies


// routes handle here

import routes from "./routes/student.routes.js";

app.use("/api/v1/student", routes);



export default app;












