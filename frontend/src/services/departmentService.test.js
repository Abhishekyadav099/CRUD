import departmentService from './departmentService';
import api from './api';

jest.mock('./api');

describe('departmentService', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('getAll fetches departments', async () => {
    const mockData = { data: [{ id: 1, name: 'HR' }] };
    api.get.mockResolvedValue(mockData);

    const result = await departmentService.getAll();
    expect(api.get).toHaveBeenCalledWith('/departments');
    expect(result).toEqual([{ id: 1, name: 'HR' }]);
  });

  test('create posts new department', async () => {
    const mockData = { data: { id: 2, name: 'Engineering' } };
    api.post.mockResolvedValue(mockData);

    const payload = { name: 'Engineering' };
    const result = await departmentService.create(payload);
    
    expect(api.post).toHaveBeenCalledWith('/departments', payload);
    expect(result).toEqual({ id: 2, name: 'Engineering' });
  });
});
