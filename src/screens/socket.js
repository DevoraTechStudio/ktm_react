

import { io } from "socket.io-client";



const socket = io("http://3.144.221.56:3004");

// socket.on('connect', () => {
//   console.log('Connected to server===========');
// });

export default socket;
