import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(process.cwd(), "backend/.env"),
});

console.log("ENV LOADED:", process.env.UPSTASH_REDIS_REST_URL);