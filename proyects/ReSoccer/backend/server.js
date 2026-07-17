import express from "express";
import cors from "cors";

import imagesRoutes from "./sections/images/images.routes.js";
import authRoutes from "./sections/auth/auth.routes.js";
import usersRoutes from "./sections/users/users.routes.js";
import editUsersRoutes from "./sections/users/edit-users.routes.js"
import delereUsersRoutes from "./sections/users/delete-users.routes.js"

import dotenv from "dotenv";

dotenv.config();


const app = express();

app.use(cors());
app.use(express.json());

// rutas
app.use("/images", imagesRoutes);
app.use("/auth", authRoutes);
app.use("/users", usersRoutes);
app.use ("/users", editUsersRoutes);
app.use ("/users", delereUsersRoutes);


app.listen(3000, "0.0.0.0", () => {
    console.log("Servidor en puerto 3000");
});