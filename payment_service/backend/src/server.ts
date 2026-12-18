import express from "express";
import { env } from "./configs/env";
import routers from "./routes/routes";
import { connectDB } from "./configs/database";

const app = express();

app.disable("x-powered-by");

// body parsing
app.use(express.json({ limit: "10mb" }))

// test api
app.use("/", routers)

// api base
app.use("/api", routers)

// start server on when database connection is successful
connectDB().then(() => {
    app.listen(env.serverPort, () => {
    console.log(`Server running on ${env.baseUrl}`)
  })
})