// Task data and immutable updates for Day Board.
export const MAX_LENGTH = 120;
export const FILTERS = ['all', 'active', 'done'];

export function cleanText(text) {
  const clean = String(text ?? '').trim().replace(/\s+/g, ' ');
  if (!clean) throw new Error('Write a few words first.');
  if (clean.length > MAX_LENGTH) {
    throw new Error(`Keep it to ${MAX_LENGTH} characters: this one has ${clean.length}.`);
  }
  return clean;
}

export function addTask(tasks, text) {
  const id = tasks.reduce((largest, task) => Math.max(largest, Number(task.id) || 0), 0) + 1;
  return [...tasks, { id, text: cleanText(text), done: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task);
}

export function editTask(tasks, id, text) {
  const clean = cleanText(text);
  return tasks.map((task) => task.id === id ? { ...task, text: clean } : task);
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function clearDone(tasks) {
  return tasks.filter((task) => !task.done);
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.done);
  if (filter === 'done') return tasks.filter((task) => task.done);
  return tasks;
}

export function leftText(tasks) {
  if (tasks.length === 0) return 'No tasks yet';
  const left = tasks.filter((task) => !task.done).length;
  if (left === 0) return 'All done';
  return `${left} task${left === 1 ? '' : 's'} left`;
}
