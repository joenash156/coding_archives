import express from "express";
import routers from "./routes/routes";


const app = express();
const PORT = process.env.PORT || 5000;


app.disable("x-powered-by");



// body parsing
app.use(express.json({ limit: "10mb" }))
// app.use(cookieParser());
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// uploads
// app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")))

// testing route
app.use("/", routers)

// API routes
app.use("/api", routers)

app.listen(PORT, () => {
  console.log(`The server is running on http://localhost:${PORT}`)
})