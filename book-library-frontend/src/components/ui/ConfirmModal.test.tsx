import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ConfirmModal from './ConfirmModal';

describe('ConfirmModal Component', () => {
  it('should render the provided message correctly', () => {
    const testMessage = 'Are you sure you want to delete this item?';
    
    render(
      <ConfirmModal 
        message={testMessage} 
        onConfirm={jest.fn()} 
        onCancel={jest.fn()} 
      />
    );

    expect(screen.getByText(testMessage)).toBeInTheDocument();
    expect(screen.getByText('Confirm')).toBeInTheDocument(); // Domyślny tytuł
  });

  it('should call onCancel function when the Cancel button is clicked', () => {
    const mockOnCancel = jest.fn();

    render(
      <ConfirmModal 
        message="Are you sure?" 
        onConfirm={jest.fn()} 
        onCancel={mockOnCancel} 
      />
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    userEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalledTimes(1);
  });

  it('should call onConfirm function when the Delete (confirm) button is clicked', () => {
    const mockOnConfirm = jest.fn();

    render(
      <ConfirmModal 
        message="Are you sure?" 
        onConfirm={mockOnConfirm} 
        onCancel={jest.fn()} 
      />
    );

    const confirmButton = screen.getByRole('button', { name: /delete/i });
    userEvent.click(confirmButton);

    expect(mockOnConfirm).toHaveBeenCalledTimes(1);
  });
});