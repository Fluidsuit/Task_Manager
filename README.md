# TaskMinder - Task Management
<img width="1863" height="878" alt="image" src="https://github.com/user-attachments/assets/d3983002-aa0b-4f26-9a87-870ac0712809" />

## Features

- ✅ **Three-Column Kanban Board**: Organize tasks into To Do, In Progress, and Done
- ➕ **Add New Tasks**: Create tasks with descriptions and custom avatars
- ✏️ **Edit Tasks**: Modify existing tasks and move them between columns
- 🗑️ **Delete Tasks**: Remove completed or unnecessary tasks
- 🖼️ **Image Upload**: Add custom avatar images for each task
- 💾 **Local Storage**: Automatically saves all tasks to browser storage
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Clean, intuitive interface with color-coded columns

## Technologies Used

- **React** - Frontend framework
- **CSS3** - Styling and animations
- **LocalStorage API** - Data persistence

## Project Structure
```
taskminder/
├── public/
│   ├── icons/          # UI icons (square, timer, done, edit, delete, etc.)
│   └── avatars/        # Avatar images
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Application styles
│   └── index.js        # Entry point
├── package.json
└── README.md
```

## Usage

### Adding a Task
1. Click the "New task" button in the top-right corner
2. Enter task description
3. Upload an  image (optional)
4. Select the status (To do, In progress, or Done)
5. Click "Add Task"

### Editing a Task
1. Click the edit icon (pencil) on any task card
2. Modify the description, image, or status
3. Click "Save Changes"

### Deleting a Task
1. Click the delete icon (trash bin) on any task card
2. Task will be removed immediately

### Moving Tasks
- Use the edit function to change a task's status and move it between columns


