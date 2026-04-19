const fs = require('fs');

const fileName = 'tasks.json';

// Get command & input
const command = process.argv[2];
const input = process.argv.slice(3).join(" ");

// Load tasks
let tasks = [];

if (fs.existsSync(fileName)) {
    tasks = JSON.parse(fs.readFileSync(fileName));
}

// ADD TASK
if (command === 'add') {
    if (!input) {
        console.log("❌ Please provide a task");
        return;
    }

    const newTask = {
        text: input,
        completed: false,
        createdAt: new Date().toLocaleString()
    };

    tasks.push(newTask);
    fs.writeFileSync(fileName, JSON.stringify(tasks, null, 2));

    console.log("✅ Task added!");
}

// LIST TASKS
else if (command === 'list') {
    if (tasks.length === 0) {
        console.log("📭 No tasks found");
        return;
    }

    console.log("\n📌 Your Tasks:\n");

    tasks.forEach((task, index) => {
        const status = task.completed ? "✅" : "❌";
        console.log(`${index + 1}. ${status} ${task.text} (${task.createdAt})`);
    });
}

// DELETE TASK
else if (command === 'delete') {
    const index = parseInt(process.argv[3]);

    if (!index || index > tasks.length) {
        console.log("❌ Invalid task number");
        return;
    }

    const removed = tasks.splice(index - 1, 1);
    fs.writeFileSync(fileName, JSON.stringify(tasks, null, 2));

    console.log(`🗑️ Deleted: ${removed[0].text}`);
}

// MARK COMPLETE
else if (command === 'done') {
    const index = parseInt(process.argv[3]);

    if (!index || index > tasks.length) {
        console.log("❌ Invalid task number");
        return;
    }

    tasks[index - 1].completed = true;
    fs.writeFileSync(fileName, JSON.stringify(tasks, null, 2));

    console.log("🎉 Task marked as completed!");
}

// HELP
else {
    console.log(`
📌 Commands:
node app.js add "task"
node app.js list
node app.js delete <task number>
node app.js done <task number>
    `);
}