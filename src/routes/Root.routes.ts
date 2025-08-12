import { Router } from "express";
import { assistantRoute } from "./Assistant.route";
import { UserRoute } from "./User.routes";
import { UpdateTokenRoute } from "./UpdateToken.route";
import { BookRoute } from "./Book.route";

const rootRoute = Router();

// rootRoute.use("/assistant", assistantRoute);
rootRoute.use("/user", UserRoute);
rootRoute.use("/update-result", UpdateTokenRoute);
rootRoute.use("/book", BookRoute);

export { rootRoute };
