// LETS MAKE A "DATING APP SERVICES"
// =======================================

//  Create a Server
import express from "express";
import { formatPrice } from "./utils.js";

const beb = express();
const PORT = 2020;

// running server
beb.listen(PORT, () => {
  console.log(`Ini layanannya jalan di http://localhost:${PORT}`);
});

beb.use(express.json());

// Middleware Logging
beb.use((req, res, next) => {
  console.log(`Requestnya: ${req.method} ${req.url}`);
  next();
});

// Error Handling
beb.use((err, req, res, next) => {
  console.error("Error: ", err.message);
  res.status(500).json({ error: "Ada yg salah nih :((" });
});

// Data Date Services
let serve = [
  {
    id: 1,
    name: "Romantic Dinner",
    price: 1000000,
  },
  {
    id: 2,
    name: "Watching a Movie",
    price: 250000,
  },
  {
    id: 3,
    name: "Sleep Call",
    price: 75000,
  },
  {
    id: 4,
    name: "Accompanying Shopping",
    price: 200000,
  },
  {
    id: 5,
    name: "Picnic in the Park",
    price: 125000,
  },
];

// GET the all services
beb.get("/serve", (req, res) => {
  const serveFormatted = serve.map((item) => ({ ...item, priceFormatted: formatPrice(item.price) }));
  res.json(serveFormatted);
});

// POST add a new services
beb.post("/serve", (req, res) => {
  const { name, price } = req.body;
  const newItem = { id: serve.length + 1, name, price };
  serve.push(newItem);
  res.status(201).json({ message: "Layanan barunya nambah nih! ", data: newItem });
});

// GET detail serve by ID
beb.get("/serve/:id", (req, res) => {
  const item = serve.find((item) => item.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ message: "Layanannya Tidak adaa :((" });
  }
  res.json({ ...item, priceFormatted: formatPrice(item.price) });
});
