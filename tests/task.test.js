const Task = require('../src/task');

describe('Task', () => {
    test('should create task with title', () => {
        const task = new Task('Test', 'Description');
        expect(task.title).toBe('Test');
    });
});

describe('Task Priority', () => {
    test('should set valid priority', () => {
        const task = new Task('Test', 'Description');
        expect(task.setPriority('high')).toBe(true);
        expect(task.priority).toBe('high');
    });

    test('should reject invalid priority', () => {
        const task = new Task('Test', 'Description');
        expect(task.setPriority('invalid')).toBe(false);
        expect(task.priority).toBe('medium');
    });
});
