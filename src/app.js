const express = require("express");
const cookieParser = require("cookie-parser");


const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/tenants", require("./routes/tenant.routes"));
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/posts", require("./routes/post.routes"));

app.use((req, res, next) => {
    res.status(404).json({ message: "Route not found" });
});

app.use(errorMiddleware);

module.exports = app;