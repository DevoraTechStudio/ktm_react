

import { io } from "socket.io-client";



const socket = io("https://admin.ktm-logistics.com/");

// socket.on('connect', () => {
//   console.log('Connected to server===========');
// });

export default socket;
