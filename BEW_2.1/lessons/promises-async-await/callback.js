function greet(name, callback) {
    console.log('Hello ' + name);
    callback();
}

// The function passed as the second argument is the callback
greet('John', function() {
    console.log('This is a callback function');
});