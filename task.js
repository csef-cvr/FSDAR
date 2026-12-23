function callbackDemo(name, callback) {
    console.log(`Hello, ${name}!`);
    callback("This is a callback message.");
}
callbackDemo("Alice", function(message) {
    console.log(message);
});