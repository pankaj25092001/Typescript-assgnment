type task= {
    type: "email";
    address: string;
  } | {
    type: "log";
    message: string;
  }
const tasks: task[] = [
  { type: "email", address: "test@test.com" },
  { type: "log", message: "User logged in" }
];
function processTask(task: { type: "email"; address: string }): string;
function processTask(task: { type: "log"; message: string }): string;
function processTask(task: task): string {
  if (task.type === "email") {
    return `Sent email to ${task.address}`;
  } else if (task.type === "log") {
    return `Log: ${task.message}`;
  }
  throw new Error("Invalid task");
}