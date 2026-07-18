import express from 'express';

const app = express();
const PORT = 3000;

// ----------------------------------------------------
// MIDDLEWARE 1: The Built-in Body Parser Guard
// This automatically handles the streams/buffers we did yesterday!
// ----------------------------------------------------
app.use(express.json());

// ----------------------------------------------------
// MIDDLEWARE 2: Our Custom Logger Guard
// ----------------------------------------------------
app.use((req, res, next) => {
    console.log(`⏱️ [LOGGER] ${new Date().toLocaleTimeString()} | ${req.method} to ${req.url}`);
    
    // CRITICAL: We must call next() to let the request move to the next guard!
    next(); 
});

// A new middleware: The "Security Guard"
const checkAuth = (req, res, next) => {
    // We check for a specific header called 'x-api-key'
    const apiKey = req.headers['x-api-key'];

    if (apiKey === 'my-secret-key') {
        console.log("✅ Auth Guard: Access Granted!");
        next(); // The user has the key, let them pass!
    } else {
        console.log("❌ Auth Guard: Access Denied!");
        // We do NOT call next(). 
        // Instead, we stop the chain and send an error response!
        res.status(401).json({ error: "Unauthorized: Missing or invalid API Key." });
    }
};

// A route that ONLY logged-in users can see
app.get('/admin-dashboard', checkAuth, (req, res) => {
    res.send('<h1>Welcome to the Admin Dashboard, Boss!</h1>');
});

// ----------------------------------------------------
// ROUTES (The VIP Lounge)
// ----------------------------------------------------
app.get('/', (req, res) => {
    // Notice we use res.send() instead of res.writeHead/res.end
    res.send('<h1>Welcome to Day 4: Express.js!</h1>');
});

app.post('/api/login', (req, res) => {
    // Look how clean this is! No req.on('data') or buffers. 
    // Express parsed it for us and put it in req.body.
    const { username, password } = req.body;
    
    console.log(`👤 Processing login for: ${username}`);
    res.json({ success: true, message: `Hello ${username}, Express is awesome!` });
});

// Spraint 4

// A mock database of products
const productsDb = [
    { id: 1, name: "Mechanical Keyboard", price: 89.99 },
    { id: 2, name: "Wireless Gaming Mouse", price: 49.99 },
    { id: 3, name: "4K Ultra-Wide Monitor", price: 349.99 }
];

// Dynamic Route using ':productId'
app.get('/api/products/:productId', (req, res) => {
    // 1. Grab the dynamic parameter from req.params
    const { productId } = req.params;
    console.log(`🔍 Looking up product ID: ${productId}`);

    // Note: Route params always come in as strings. 
    // We must convert it to a Number to match our database ID!
    const product = productsDb.find(p => p.id === Number(productId));

    // 2. If the product is found, send it back!
    if (product) {
        res.json({ success: true, data: product });
    } else {
        // 3. Otherwise, send a clean 404 status code
        res.status(404).json({ 
            success: false, 
            error: `Product with ID ${productId} not found.` 
        });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Express App running at http://localhost:${PORT}`);
});
