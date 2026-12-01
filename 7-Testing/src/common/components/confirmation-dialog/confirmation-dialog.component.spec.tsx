import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { ConfirmationDialogComponent } from './confirmation-dialog.component';
import userEvent from '@testing-library/user-event';

describe('ConfirmationDialogComponent', () => {
  it('muestra el título, el mensaje y los botones cuando está abierto', () => {
    const props = {
      isOpen: true,
      title: 'Eliminar proyecto',
      labels: { closeButton: 'Cancelar', acceptButton: 'Eliminar' },
      onAccept: vi.fn(),
      onClose: vi.fn(),
    };

    render(
      <ConfirmationDialogComponent {...props}>
        ¿Quieres eliminar este proyecto?
      </ConfirmationDialogComponent>
    );

    const dialog = within(screen.getByRole('dialog'));

    expect(dialog.getByText('Eliminar proyecto')).toBeInTheDocument();
    expect(
      dialog.getByText('¿Quieres eliminar este proyecto?')
    ).toBeInTheDocument();
    expect(
      dialog.getByRole('button', { name: 'Cancelar' })
    ).toBeInTheDocument();
    expect(
      dialog.getByRole('button', { name: 'Eliminar' })
    ).toBeInTheDocument();
  });

  it('pide cerrar el diálogo sin aceptar cuando se pulsa Cancelar', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onAccept = vi.fn();

    render(
      <ConfirmationDialogComponent
        isOpen={true}
        title="Eliminar proyecto"
        labels={{ closeButton: 'Cancelar', acceptButton: 'Eliminar' }}
        onClose={onClose}
        onAccept={onAccept}
      >
        ¿Quieres eliminar este proyecto?
      </ConfirmationDialogComponent>
    );

    await user.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onAccept).not.toHaveBeenCalled();
  });

  it('acepta y pide cerrar el diálogo cuando se pulsa Eliminar', async () => {
    const user = userEvent.setup();
    const onAccept = vi.fn();
    const onClose = vi.fn();

    render(
      <ConfirmationDialogComponent
        isOpen={true}
        title="Eliminar proyecto"
        labels={{ closeButton: 'Cancelar', acceptButton: 'Eliminar' }}
        onAccept={onAccept}
        onClose={onClose}
      >
        ¿Quieres eliminar este proyecto?
      </ConfirmationDialogComponent>
    );

    await user.click(screen.getByRole('button', { name: 'Eliminar' }));

    expect(onAccept).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('oculta el diálogo cuando isOpen es false', () => {
    const props = {
      isOpen: false,
      title: 'Eliminar proyecto',
      labels: { closeButton: 'Cancelar', acceptButton: 'Eliminar' },
      onAccept: vi.fn(),
      onClose: vi.fn(),
    };

    render(
      <ConfirmationDialogComponent {...props}>
        ¿Quieres eliminar este proyecto?
      </ConfirmationDialogComponent>
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
