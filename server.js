import express from "express";

const PORT = 3000;
const app = express();

function calculateGcd(a, b) {
    while (b !== 0) {
        [a, b] = [b, a % b];
    }
    return a;
}

function calculateLsm(x, y) {
    return (x * y) / calculateGcd(x, y);
}

app.get("/app/app100apple_gmail_com", (req, res) => {
    const { x, y } = req.query;
    const a = Number(x);
    const b = Number(y);

    if (x === undefined || y === undefined || !Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a <= 0 || b <= 0) {
        return res.type("text/plain").send("NaN");
    }

    const result = calculateLsm(a, b);

    return res.type("text/plain").send(result);
});

app.listen(PORT, () => console.log(`Server is running on ${PORT} port`));