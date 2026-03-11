import employeeService from './employeeService';
import api from './api';

jest.mock('./api');

describe('employeeService', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('getAll should fetch employees', async () => {
    const mockData = { content: [{ id: 1, name: 'John Doe' }] };
    api.get.mockResolvedValue({ data: mockData });

    const result = await employeeService.getAll({ page: 0, size: 10 });
    expect(api.get).toHaveBeenCalledWith('/employees', { params: { page: 0, size: 10 } });
    expect(result).toEqual(mockData);
  });

  it('getById should fetch a single employee by id', async () => {
    const mockData = { id: 1, name: 'John Doe' };
    api.get.mockResolvedValue({ data: mockData });

    const result = await employeeService.getById(1);
    expect(api.get).toHaveBeenCalledWith('/employees/1');
    expect(result).toEqual(mockData);
  });

  it('create should post new employee data', async () => {
    const payload = { name: 'Jane Doe', departmentId: 2 };
    const mockData = { id: 2, ...payload };
    api.post.mockResolvedValue({ data: mockData });

    const result = await employeeService.create(payload);
    expect(api.post).toHaveBeenCalledWith('/employees', payload);
    expect(result).toEqual(mockData);
  });

  it('update should put updated employee data', async () => {
    const payload = { name: 'Jane Smith' };
    const mockData = { id: 2, ...payload };
    api.put.mockResolvedValue({ data: mockData });

    const result = await employeeService.update(2, payload);
    expect(api.put).toHaveBeenCalledWith('/employees/2', payload);
    expect(result).toEqual(mockData);
  });

  it('remove should delete employee by id', async () => {
    api.delete.mockResolvedValue({});

    await employeeService.remove(2);
    expect(api.delete).toHaveBeenCalledWith('/employees/2');
  });
});
