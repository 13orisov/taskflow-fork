// Task tests
const Task = require('../src/task');

describe('Task', () => {
    test('should create task with title', () => {
        const task = new Task('Test', 'Description');
        expect(task.title).toBe('Test');
    });
});
