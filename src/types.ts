export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
  listType: 'today' | 'upcoming' | 'sticky' | 'calendar';
}

export type SidebarTab = 'upcoming' | 'today' | 'calendar' | 'sticky';

export interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmVariant?: 'primary' | 'danger';
}
