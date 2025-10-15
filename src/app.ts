import express, {
    type Request,
    type Response,
    type NextFunction,
    type Express,
} from "express";
import userRoutes from "./api/v1/routes/userRoutes";
import adminRoutes from "./api/v1/routes/adminRoutes";

const app: Express = express();
app.use(express.json());

app.use("/api/v1/users", userRoutes);

app.use("/api/v1/admin", adminRoutes);

app.use((err: Error, req: Request, res: Response, next: NextFunction): void => {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
});

export default app;
