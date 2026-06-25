import express from "express";
import { createServer } from "node:http"
import dns from "node:dns";
import  mongoose  from "mongoose";
import cors from "cors";
import { connectToSocket } from "./Controllers/SocketManager.js";
import cookieParser from "cookie-parser";
import userRouter from "./routes/userRouter.js"





const app = express();
dns.setServers(["8.8.8.8", "1.1.1.1"]);
mongoose.set("bufferCommands", false);
app.use(cors({
    origin:'http://localhost:5173',
    methods:['GET','POST'],
    credentials:true,
}));
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb", extended: true}));
app.use(cookieParser());
app.set("port",8000);
app.use('/',userRouter);
const server = createServer(app);
const io = connectToSocket(server);


const MONGO_URI =
    process.env.MONGO_URI ||
    "mongodb+srv://eko30603_db_user:uKeGbQnzTi6fFJzj@cluster0.n528wy8.mongodb.net/?appName=Cluster0";


async function main() {
    try {
        await mongoose.connect(MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log("MongoDB connection successful");
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
    }

    server.listen(app.get("port"),()=>{
        console.log(`Listening on port 8000`);
    })   
}
main();
