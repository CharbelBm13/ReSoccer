import express from "express";
import cors from "cors";

import imagesRoutes from "./sections/images/images.routes.js";
import authRoutes from "./sections/auth/auth.routes.js";
import usersRoutes from "./sections/users/users.routes.js";
import editUsersRoutes from "./sections/users/edit-users.routes.js"
import deleteUsersRoutes from "./sections/users/delete-users.routes.js"
import fieldsRoutes from "./sections/fields/fields.routes.js";
import reservesRoutes from "./sections/reserves/reserves.routes.js";
import getReservesRoutes from "./sections/reserves/get-reserves.routes.js";
import uniqueReservesRoutes from "./sections/reserves/unique-reserves.routes.js";
import deleteReserveRoutes from "./sections/reserves/delete-reserve.routes.js";
import uniqueReservesOwnerRoutes from "./sections/reserves/unique-reserves-owner.routes.js";
import getOwnersRoutes from "./sections/users/get-owners.routes.js";
import addFieldRoutes from "./sections/fields/add-field.routes.js";
import ownerFieldsRoutes from "./sections/fields/owner-fields.routes.js";
import editFieldRoutes from "./sections/fields/edit-field.routes.js";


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
app.use ("/users", deleteUsersRoutes);
app.use ("/users", getOwnersRoutes);
app.use("/fields", fieldsRoutes);
app.use("/fields", addFieldRoutes);
app.use("/fields", ownerFieldsRoutes);
app.use("/fields", editFieldRoutes);
app.use("/reserves", uniqueReservesOwnerRoutes);
app.use("/reserves", reservesRoutes);
app.use("/reserves", getReservesRoutes);
app.use("/reserves", uniqueReservesRoutes);
app.use("/reserves", deleteReserveRoutes);



app.listen(3000, "0.0.0.0", () => {
    console.log("Servidor en puerto 3000");
});