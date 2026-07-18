// import http from 'http';

// // 1. Create the server
// const server = http.createServer((req, res) => {
//     // This callback function runs EVERY time a user visits our server!
//     console.log("-----------------------------------------");
//     console.log(`🔔 Incoming Request Received!`);
//     console.log(`Method: ${req.method}`);
//     console.log(`URL Path: ${req.url}`);
//     console.log("-----------------------------------------");

//     // Send a response headers (Status: 200 OK, Content-Type: HTML)
//     res.writeHead(200, { 'Content-Type': 'text/html' });

//     // Send the response body
//     res.end('<h1>Welcome to Day 3 of Backend Mastery!</h1>');
// });

// // 2. Start the server on Port 3000
// const PORT = 3000;
// server.listen(PORT, () => {
//     console.log(`🚀 Server is listening at http://localhost:${PORT}`);
// });


                    // Spraint 2
import http from 'http';

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Incoming: ${method} ${url}`);

    // Route 1: Home Page
    if (url === '/' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Welcome to our Raw Home Page!</h1><p>Visit <a href="/about">About Us</a></p>');
    } 
    // Route 2: About Page
    else if (url === '/about' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>About Us</h1><p>We are software engineers building backends from scratch!</p>');
    } 
    // Route 3: API Endpoint (Returning JSON!)
    else if (url === '/api/user' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        
        // We MUST convert JS objects to a plain string before sending over the network
        const userData = {
            id: 101,
            name: "Dell User",
            semester: 6,
            role: "Software Engineering Student"
        };
        res.end(JSON.stringify(userData));
    } 
    // Route 3.5: Receiving dynamic data (POST Request)
    else if (url === '/api/login' && method === 'POST') {
        let bodyChunks = [];

        // 1. Listen for incoming pieces (chunks) of data
        req.on('data', (chunk) => {
            console.log("📦 Received a chunk of binary data:", chunk);
            bodyChunks.push(chunk);
        });

        // 2. Listen for the completion event
        req.on('end', () => {
            // Combine all the raw binary chunks and convert them into a readable string
            const completeBody = Buffer.concat(bodyChunks).toString();
            console.log("📜 Complete raw body string assembled:", completeBody);

            try {
                // Parse the string into a real JavaScript object
                const parsedData = JSON.parse(completeBody);
                console.log("👤 Parsed User Object:", parsedData);

                // Send a success response back to the client
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ 
                    success: true, 
                    message: `Welcome back, ${parsedData.username || 'User'}!` 
                }));

            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: "Invalid JSON format received!" }));
            }
        });
    }
    // Route 4: Fallback (404 Page Not Found)
    else {
        // Skip favicon logging to keep output clean
        if (url !== '/favicon.ico') {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404: Page Not Found</h1><p>The page you are looking for does not exist.</p>');
        } else {
            res.writeHead(404);
            res.end();
        }
    }
});
//spraint4
// A function that acts as a client to fetch external data
async function fetchExternalData() {
    try {
        console.log("\n🌐 Outbound Client: Sending request to JSONPlaceholder API...");
        
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        
        // This parses the incoming stream and buffer behind the scenes for you!
        const data = await response.json(); 
        
        console.log("📥 Outbound Client: Received data from external server:");
        console.log(data);
        console.log("-----------------------------------------\n");
    } catch (error) {
        console.error("❌ Outbound Client Error:", error.message);
    }
}

// Call the function immediately when we start the server
fetchExternalData();

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`🚀 Raw Router running at http://localhost:${PORT}`);
});