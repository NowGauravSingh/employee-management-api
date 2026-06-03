import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';

@Injectable()
export class EmployeeService {
  private employees = [
    {
      id: 101,
      name: 'Rahul',
      department: 'IT',
    },
    {
      id: 102,
      name: 'Priya',
      department: 'HR',
    },
  ];

  findAll() {
    return this.employees;
  }

  findOne(id: number) {
    return this.employees.find(
      (employee) => employee.id === id,
    );
  }

  create(
    createEmployeeDto: CreateEmployeeDto,
  ) {
    const maxId =
      this.employees.length > 0
        ? Math.max(
            ...this.employees.map(
              (employee) => employee.id,
            ),
          )
        : 100;

    const newEmployee = {
      id: maxId + 1,
      ...createEmployeeDto,
    };

    this.employees.push(newEmployee);

    return newEmployee;
  }

  update(
    id: number,
    updateEmployeeDto: UpdateEmployeeDto,
  ) {
    const employee = this.findOne(id);

    if (!employee) {
      return null;
    }

    Object.assign(
      employee,
      updateEmployeeDto,
    );

    return employee;
  }

  remove(id: number) {
    const index = this.employees.findIndex(
      (employee) => employee.id === id,
    );

    if (index === -1) {
      return null;
    }

    const deletedEmployee =
      this.employees[index];

    this.employees.splice(index, 1);

    return deletedEmployee;
  }
}