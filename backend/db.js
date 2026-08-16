import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'db.json');

// Helper to read DB, initializing if not present
export async function readDb() {
  try {
    const data = await fs.readFile(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      const initialDb = { users: [], tasks: [] };
      await writeDb(initialDb);
      return initialDb;
    }
    throw error;
  }
}

// Helper to write DB
export async function writeDb(data) {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// User Actions
export async function findUserByEmail(email) {
  const db = await readDb();
  return db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

export async function findUserById(id) {
  const db = await readDb();
  return db.users.find(u => u.id === id);
}

export async function createUser(email, hashedPassword, name) {
  const db = await readDb();
  const newUser = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    email,
    password: hashedPassword,
    name,
    createdAt: new Date().toISOString()
  };
  db.users.push(newUser);
  await writeDb(db);
  return newUser;
}

// Task CRUD Actions
export async function getTasksForUser(userId) {
  const db = await readDb();
  return db.tasks.filter(t => t.userId === userId);
}

export async function createTask(userId, title, description = '', completed = false) {
  const db = await readDb();
  const newTask = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    userId,
    title,
    description,
    completed,
    createdAt: new Date().toISOString()
  };
  db.tasks.push(newTask);
  await writeDb(db);
  return newTask;
}

export async function updateTask(id, userId, updates) {
  const db = await readDb();
  const taskIndex = db.tasks.findIndex(t => t.id === id && t.userId === userId);
  if (taskIndex === -1) return null;

  db.tasks[taskIndex] = {
    ...db.tasks[taskIndex],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  await writeDb(db);
  return db.tasks[taskIndex];
}

export async function deleteTask(id, userId) {
  const db = await readDb();
  const taskIndex = db.tasks.findIndex(t => t.id === id && t.userId === userId);
  if (taskIndex === -1) return false;

  db.tasks.splice(taskIndex, 1);
  await writeDb(db);
  return true;
}
