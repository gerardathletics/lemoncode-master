import { mapProjectFromApiToVm } from './project.mapper';
import * as viewModel from './project.vm';
import * as apiModel from './api/project.api-model';

describe('mapProjectFromApiToVm', () => {
  it('devuelve un proyecto vacío cuando recibe null', () => {
    // Arrange: preparar los datos
    const project = null;
    const expected = viewModel.createEmptyProject();

    // Act: ejecutar la función
    const result = mapProjectFromApiToVm(project);

    // Assert: comprobar el resultado
    expect(result).toEqual(expected);
  });

  it('devuelve un proyecto vacío cuando recibe undefined', () => {
    const project = undefined;
    const expected = viewModel.createEmptyProject();

    const result = mapProjectFromApiToVm(project);

    expect(result).toEqual(expected);
  });

  it('conserva los datos de un proyecto con empleados', () => {
    // preparar la entrada y la salida esperada
    const project: apiModel.Project = {
      id: 'project-1',
      name: 'Portal de clientes',
      externalId: 'EXT-123',
      comments: 'Proyecto de ejemplo',
      isActive: true,
      employees: [
        {
          id: 'employee-1',
          employeeName: 'Ana',
          isAssigned: true,
        },
      ],
    };

    const expected: viewModel.Project = {
      id: 'project-1',
      name: 'Portal de clientes',
      externalId: 'EXT-123',
      comments: 'Proyecto de ejemplo',
      isActive: true,
      employees: [
        {
          id: 'employee-1',
          employeeName: 'Ana',
          isAssigned: true,
        },
      ],
    };

    // ejecutar el mapper real
    const result = mapProjectFromApiToVm(project);

    // comparar el resultado con lo esperado
    expect(result).toEqual(expected);
  });

  it('devuelve una lista vacía cuando employees es null', () => {
    const project: apiModel.Project = {
      id: 'project-1',
      name: 'Portal de clientes',
      isActive: true,
      employees: null,
    };

    const result = mapProjectFromApiToVm(project);

    expect(result.employees).toEqual([]);
  });
});
