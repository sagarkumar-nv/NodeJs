// OS module in nodejs allows to interact with underlying operating system.

const os = require("os");
console.log(`OS Platform: ${os.platform()}`);
console.log(`OS Type: ${os.type(0)}`);
console.log(`OS Release: ${os.release()}`);
console.log(`CPU Architecture: ${os.arch()}`);
console.log(`Hostname: ${os.hostname()}`);

