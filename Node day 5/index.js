import express from 'express';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js'; // 1. Import the new routes

const app = express();
const PORT = 3000;

app.use(express.json());

// Mount Routers
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes); // 2. Mount under /api/users

// ----------------------------------------------------
// THE GLOBAL ERROR HANDLING GUARD (Must have 4 arguments!)
// ----------------------------------------------------
app.use((err, req, res, next) => {
    console.error("🚨 [GLOBAL ERROR CAUGHT]:", err.message);

    // Send a structured, safe response to the client
    res.status(500).json({
        success: false,
        error: "Internal Server Error",
        message: err.message // In a production app, you might hide this for security!
    });
});

app.listen(PORT, () => {
    console.log(`🚀 MVC Server running at http://localhost:${PORT}`);
});