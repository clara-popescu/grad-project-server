const express = require("express");
const cors = require("cors");
const { SerialPort } = require("serialport");

const app = express();
app.use(cors());
app.use(express.json());

// 🔌 connect to Arduino
const port = new SerialPort({
    path: "/dev/cu.usbserial-10",
    baudRate: 9600
});

port.on("open", () => {
    console.log("Serial connected");
});

app.post("/trigger", (req, res) => {
    console.log("TOUCH");
    port.write("TOUCH\n");
    res.send("OK");
});

app.listen(3000, "0.0.0.0", () => {
    console.log("🚀 Server running on port 3000");
});