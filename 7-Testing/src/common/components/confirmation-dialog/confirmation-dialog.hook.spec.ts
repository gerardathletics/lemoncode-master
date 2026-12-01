import { act, renderHook } from '@testing-library/react';
import { createEmptyLookup } from '#common/models';
import { useConfirmationDialog } from './confirmation-dialog.hook';

describe('useConfirmationDialog', () => {
  it('empieza con el diálogo cerrado y sin un elemento seleccionado', () => {
    const { result } = renderHook(() => useConfirmationDialog());

    expect(result.current.isOpen).toBe(false);
    expect(result.current.itemToDelete).toEqual(createEmptyLookup());
  });

  it('abre el diálogo y guarda el elemento seleccionado', () => {
    const item = { id: 'project-1', name: 'Portal de clientes' };
    const { result } = renderHook(() => useConfirmationDialog());

    act(() => {
      result.current.onOpenDialog(item);
    });

    expect(result.current.isOpen).toBe(true);
    expect(result.current.itemToDelete).toEqual(item);
  });

  it('cierra un diálogo abierto cuando se llama a onClose', () => {
    const { result } = renderHook(() => useConfirmationDialog());

    act(() => {
      result.current.onOpenDialog({
        id: 'project-1',
        name: 'Portal de clientes',
      });
    });
    expect(result.current.isOpen).toBe(true);

    act(() => {
      result.current.onClose();
    });

    expect(result.current.isOpen).toBe(false);
  });

  it('borra el elemento seleccionado cuando se llama a onAccept', () => {
    const item = { id: 'project-1', name: 'Portal de clientes' };
    const { result } = renderHook(() => useConfirmationDialog());

    act(() => {
      result.current.onOpenDialog(item);
    });
    expect(result.current.itemToDelete).toEqual(item);

    act(() => {
      result.current.onAccept();
    });

    expect(result.current.itemToDelete).toEqual(createEmptyLookup());
  });
});
