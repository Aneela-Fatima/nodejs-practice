                //  spraint 1
// import fs from 'fs';

// console.log("🍔 1. Guest 1 orders a burger (Sync - starts executing immediately)");

// // 1. A timer (Simulating an asynchronous delay)
// setTimeout(() => {
//     console.log("⏰ 2. Timer callback executed (Burger is ready!)");
// }, 0); // Note: Even with 0 milliseconds!

// // 2. An asynchronous file read
// fs.readFile('package.json', 'utf8', (err, data) => {
//     console.log("📄 3. File read callback executed (Bill prepared!)");
// });

// console.log("🏃 4. Waiter runs to take Guest 2's order (Sync code ends)");



                        // spraint 2
// import fs from 'fs';

// console.log("🚀 1. Start");

// // Simulating a timer that should run in 10ms
// setTimeout(() => {
//     console.log("⏰ 2. This timer callback wants to run!");
// }, 10);

// // Simulating a heavy, CPU-blocking synchronous task
// console.log("⏳ 3. Starting a massive blocking sync loop...");
// const startTime = Date.now();
// while (Date.now() - startTime < 3000) {
//     // This loop does absolutely nothing but block the thread for 3 full seconds!
// }
// console.log("✅ 4. Heavy sync loop finished.");

// console.log("🏁 5. End of script");


// import fs from 'fs/promises'; // Note the '/promises' import!

// async function readMyFile() {
//     try {
//         console.log("📂 1. Requesting file read...");
        
//         // 'await' pauses this function, letting the Event Loop handle other tasks 
//         // while the OS reads the file in the background.
//         const data = await fs.readFile('package.json', 'utf8');
        
//         console.log("📄 3. File successfully read!");
//         // We can parse the JSON file cleanly
//         const packageObj = JSON.parse(data);
//         console.log("Project Name:", packageObj.name);
        
//     } catch (error) {
//         console.error("❌ An error occurred:", error.message);
//     }
// }

// readMyFile();
// console.log("🏃 2. Waiter is free to take other orders while file is reading!");



                        // Spraint 3
// console.log("🏁 1. Synchronous Start");

// // 1. A standard Macrotask (Timer)
// setTimeout(() => {
//     console.log("⏰ 2. Macrotask: setTimeout executed!");
// }, 0);

// // 2. A Microtask (Promise)
// Promise.resolve().then(() => {
//     console.log("💎 3. Microtask: Promise executed!");
// });

// // 3. The Ultimate VIP (process.nextTick)
// process.nextTick(() => {
//     console.log("⚡ 4. Super VIP: process.nextTick executed!");
// });

// console.log("🏁 5. Synchronous End");



                        // spraint 4
import { EventEmitter } from 'events';

// 1. Create an instance of the emitter
const orderTracker = new EventEmitter();

// 2. Set up listener 1: What to do when order is placed
orderTracker.on('order-placed', (orderId, foodItem) => {
    console.log(`🍳 Kitchen: Received order #${orderId} for ${foodItem}. Starting to cook!`);
});

// 3. Set up listener 2: Update the customer
orderTracker.on('order-placed', (orderId, foodItem) => {
    console.log(`📱 App Notification: Your order #${orderId} (${foodItem}) is being prepared!`);
});
orderTracker.on('order-placed', (orderId,foodItem)=>{
    console.log(`🚴‍♂️ Driver dispatched. ETA: 15 mins`)
})

// 4. Trigger (emit) the event after 2 seconds
console.log("🛒 Customer is clicking 'Order Now'...");

setTimeout(() => {
    const orderId = 4058;
    const foodItem = "Double Cheese Burger";
    
    console.log("\n🔔 [EVENT EMITTED] Order successfully placed!");
    orderTracker.emit('order-placed', orderId, foodItem);
}, 2000);