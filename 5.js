var tasks = [
    { type: "email", address: "test@test.com" },
    { type: "log", message: "User logged in" }
];
function processTask(task) {
    if (task.type === "email") {
        return "Sent email to ".concat(task.address);
    }
    else if (task.type === "log") {
        return "Log: ".concat(task.message);
    }
    throw new Error("Invalid task");
}
