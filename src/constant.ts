import type { Task } from "./types";


export const DEFAULT_TASKS: Task[] = [
    {
        id: 'task-1',
        title: 'Track user behaviour',
        description: 'Make a detailed note of user behaviour',
        completed: false,
        createdAt: Date.now() - 3600000 * 3,
        listType: 'today',
    },
    {
        id: 'task-2',
        title: 'Create a database of clients',
        description: 'Make a complete register for clients',
        completed: false,
        createdAt: Date.now() - 3600000 * 2,
        listType: 'today',
    },
    {
        id: 'task-3',
        title: 'Review documents',
        description: 'Check documents carefully',
        completed: true,
        createdAt: Date.now() - 3600000,
        listType: 'today',
    },
    {
        id: 'task-4',
        title: 'Print business card',
        description: 'Card printing for hotel or dhaba advertisement',
        completed: false,
        createdAt: Date.now(),
        listType: 'today',
    },
];