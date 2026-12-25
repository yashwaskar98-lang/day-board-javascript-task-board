// Browser storage helpers. Invalid or old data is ignored safely.
export const STORAGE_KEY = 'day-board.tasks';

export function saveTasks(storage, tasks) {
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}

export function loadTasks(storage) {
  if (!storage) return [];
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((task) =>
      task &&
      Number.isInteger(task.id) &&
      typeof task.text === 'string' &&
      task.text.trim().length > 0 &&
      typeof task.done === 'boolean'
    );
  } catch {
    return [];
  }
}
