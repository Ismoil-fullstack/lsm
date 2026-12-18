import express from "express";
import { configDotenv } from "dotenv";

configDotenv();
const app = express();
const PORT = process.env.PORT || 3000;

function calculateGcd(a, b) {
    while (b !== 0n) {
        [a, b] = [b, a % b];
    }
    return a;
}

function calculateLcm(x, y) {
    return (x / calculateGcd(x, y)) * y;
}

app.get("/app/app100apple_gmail_com", (req, res) => {
    const { x, y } = req.query;
    if (
        typeof x !== "string" ||
        typeof y !== "string" ||
        !/^[1-9]\d*$/.test(x) ||
        !/^[1-9]\d*$/.test(y)
    ) {
        return res.type("text/plain").send("NaN");
    }

    const a = BigInt(x);
    const b = BigInt(y);
    const result = calculateLcm(a, b);
    return res.type("text/plain").send(result.toString());
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
