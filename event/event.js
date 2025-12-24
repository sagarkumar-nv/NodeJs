//An event in NodeJS is an action or occurrence, such as a user click, a file being read, or a message being received, that NodeJS can respond to.

const EventEmitter = require("events");
const myEmitter = new EventEmitter();

myEmitter.on("event", () => {
    console.log("An Event Occurred!");
});

myEmitter.on("delivery", (item) => {
    console.log(`Parcel received: ${item}`);
})

myEmitter.emit("event");
myEmitter.emit("delivery", "Bag");
