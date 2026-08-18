# TaskFlow API Documentation

## Task Class
### constructor(title, description)
Creates a new task.

### updateStatus(status)
Updates task status. Valid values: 'todo', 'in-progress', 'done'

### setPriority(priority)
Sets task priority. Valid values: 'low', 'medium', 'high', 'urgent'
Returns: boolean - true if priority was set
