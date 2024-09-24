// // // socket.js
// // import io from 'socket.io-client';

// // import { io } from "socket.io-client";

// // // Replace 'http://your-server-url' with your actual server URL
// // // const socket = io('https://uptechwebsolutions.com');
// // // const socket = io('https://ktm-logistics.com');
// // const socket = io('http://13.59.68.22:3004', {
// //     // transports: ['websocket'], // Use only WebSocket
// //     reconnection: true,         // Enable reconnection
// //     reconnectionAttempts: Infinity,
// //     reconnectionDelay: 1000,
// //     reconnectionDelayMax: 5000,
// //     timeout: 20000,
// // });

// // export default socket;
// import io from 'socket.io-client';

// const socket = io('http://13.59.68.22:3004', {
//   timeout: 5000, // Adjust the timeout (in milliseconds)
//   transports: ['websocket', 'polling'],
// //   transports: ['websocket'], // Ensure you're using WebSocket transport
// });

// export default socket;

// // const socket = io('http://13.59.68.22:3004', {
// //     timeout: 5000,
// //     transports: ['websocket'], // Ensure you're using WebSocket transport
// //   });

// //   export default socket;

// socket.js

import io from 'socket.io-client';

// Connect to the server
/* const socket = io('http://13.59.68.22:3004', {
  timeout: 10000, // Increase timeout
  transports: ['websocket', 'polling'], // Enable multiple transports
}); */

// const socket = io('http://13.59.68.22:3004'); // Replace with your server address
    
//     socket.on('connect', () => {
//       console.log('Connected to server');
//     });

//     socket.on('message', (data) => {
//       console.log('Received message:', data);
//     });
const socket = io('http://18.118.188.212:3004'); // Replace with your server address

socket.on('connect', () => {
  console.log('Connected to server===========');
});

export default socket;
