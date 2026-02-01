import express from "express";
import appRouter from "./routes";
import cors from "cors";
import {errorHandler} from "./middlewares/error-handler";

const app = express();

app.use(cors());

app.use(express.json());

app.use(appRouter);

app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server running on port 3000");
})