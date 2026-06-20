import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App';

describe('Frontend Todo App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders default tasks when first loaded', () => {
    render(<App />);
    expect(screen.getByText('Create a database of clients')).toBeInTheDocument();
  });

  it('allows adding a new task and selects it', () => {
    render(<App />);

    // When user clicks on "+Add a new task" button
    const addBtn = screen.getByText(/Add a new task/i);
    fireEvent.click(addBtn);

    // Get input field to enter task title
    const input = screen.getByPlaceholderText(/Please enter task title/i);
    fireEvent.change(input, { target: { value: 'Check for text or description' } });

    // On submitting form
    fireEvent.submit(input);

    // Verify task is in the list
    expect(screen.getByText('Check for text or description')).toBeInTheDocument();

    // Verify it is selected and shows up in detail in right column under title field
    const detailTitleInput = screen.getByPlaceholderText('Task Title') as HTMLInputElement;
    expect(detailTitleInput.value).toBe('Check for text or description');
  });

  it('prevents adding empty tasks and shows error message', () => {
    render(<App />);

    const addBtn = screen.getByText(/Add a new task/i);
    fireEvent.click(addBtn);

    const input = screen.getByPlaceholderText(/Please enter task title/i);
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.submit(input);

    expect(screen.getByText(/Task title cannot be empty/i)).toBeInTheDocument();
  });

  it('prevents adding task title exceeding 120 characters', () => {
    render(<App />);

    const addBtn = screen.getByText(/Add a new task/i);
    fireEvent.click(addBtn);

    const input = screen.getByPlaceholderText(/Please enter task title/i);
    const longTitle = 'a'.repeat(121);
    fireEvent.change(input, { target: { value: longTitle } });
    fireEvent.submit(input);

    expect(screen.getByText(/Task title cannot exceed 120 characters/i)).toBeInTheDocument();
  });

  it('allows editing a task title and description', () => {
    render(<App />);

    // Select "Track user behaviour"
    const taskItem = screen.getByText('Track user behaviour');
    fireEvent.click(taskItem);

    // Update details in detail pane
    const titleInput = screen.getByPlaceholderText('Task Title');
    const descInput = screen.getByPlaceholderText('Description');
    const saveBtn = screen.getByText('Save Changes');

    fireEvent.change(titleInput, { target: { value: 'Note down user behaviour' } });
    fireEvent.change(descInput, { target: { value: 'Schedule calls with 10 clients' } });
    fireEvent.click(saveBtn);

    // Confirm in modal
    const modalSaveBtn = document.querySelector('.btn-confirm-primary') as HTMLButtonElement;
    fireEvent.click(modalSaveBtn);

    // Verify list and detail pane are updated
    expect(screen.getByText('Note down user behaviour')).toBeInTheDocument();
    expect(screen.queryByText('Track user behaviour')).not.toBeInTheDocument();
    expect(screen.getByText('Changes saved successfully!')).toBeInTheDocument();
  });

  it('allows marking a task completed and toggling back', () => {
    render(<App />);

    const checkbox = screen.getAllByRole('checkbox')[0] as HTMLInputElement;
    expect(checkbox.checked).toBe(false);

    // Toggle complete
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);

    // Toggle again
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(false);
  });

  it('filters task list via search query', () => {
    render(<App />);

    const searchInput = screen.getByPlaceholderText('Search...');

    // Search for "database"
    fireEvent.change(searchInput, { target: { value: 'database' } });

    // "Create a database of clients" should be visible
    expect(screen.getByText('Create a database of clients')).toBeInTheDocument();

    // Other tasks should be filtered out
    expect(screen.queryByText('Track user behaviour')).not.toBeInTheDocument();
    expect(screen.queryByText('Review documents')).not.toBeInTheDocument();
  });

  it('allows deleting a task', () => {
    render(<App />);

    // Select "Print business card"
    const taskItem = screen.getByText('Print business card');
    fireEvent.click(taskItem);

    // Click delete
    const deleteBtn = screen.getByText('Delete');
    fireEvent.click(deleteBtn);

    // Confirm in modal
    const modalDeleteBtn = document.querySelector('.btn-confirm-danger') as HTMLButtonElement;
    fireEvent.click(modalDeleteBtn);

    // Verify task is removed
    expect(screen.queryByText('Print business card')).not.toBeInTheDocument();
    expect(screen.getByText('Task deleted successfully!')).toBeInTheDocument();
  });

  it('persists data to localStorage', () => {
    render(<App />);

    // Toggle first checkbox (index 0 corresponds to completed checkbox)
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    // Check localStorage has been updated
    const savedData = window.localStorage.getItem('todo.items.v1');
    expect(savedData).not.toBeNull();

    const tasks = JSON.parse(savedData!);
    // Find task-4 which was just toggle clicked
    const task4 = tasks.find((t: any) => t.id === 'task-4');
    expect(task4.completed).toBe(true);
  });

  it('disables inputs when the selected task is completed', () => {
    render(<App />);

    // Select "Review documents" (which is completed by default)
    const taskItem = screen.getByText('Review documents');
    fireEvent.click(taskItem);

    // Verify fields are disabled
    const titleInput = screen.getByPlaceholderText('Task Title') as HTMLInputElement;
    const descInput = screen.getByPlaceholderText('Description') as HTMLTextAreaElement;
    const listSelect = screen.getByLabelText('List Category') as HTMLSelectElement;
    const saveBtn = screen.getByText('Save Changes') as HTMLButtonElement;

    expect(titleInput.disabled).toBe(true);
    expect(descInput.disabled).toBe(true);
    expect(listSelect.disabled).toBe(true);
    expect(saveBtn.disabled).toBe(true);

    // Verify info banner is visible
    expect(screen.getByText(/marked as completed and cannot be edited/i)).toBeInTheDocument();
  });
});
