import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  NotFoundException,
  Patch,
  Delete,
} from '@nestjs/common';

import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';

@Controller('employee')
export class EmployeeController {
  constructor(
    private readonly employeeService: EmployeeService,
  ) {}

  @Get()
  getAllEmployees() {
    return this.employeeService.findAll();
  }

  @Get(':id')
  getEmployeeById(
    @Param('id') id: string,
  ) {
    const employee =
      this.employeeService.findOne(Number(id));

    if (!employee) {
      throw new NotFoundException(
        `Employee ${id} not found`,
      );
    }

    return employee;
  }

  @Post()
  createEmployee(
    @Body() createEmployeeDto: CreateEmployeeDto,
  ) {
    return this.employeeService.create(
      createEmployeeDto,
    );
  }

  @Patch(':id')
  updateEmployee(
    @Param('id') id: string,
    @Body() updateEmployeeDto: UpdateEmployeeDto,
  ) {
    const employee =
      this.employeeService.update(
        Number(id),
        updateEmployeeDto,
      );

    if (!employee) {
      throw new NotFoundException(
        `Employee ${id} not found`,
      );
    }

    return employee;
  }

  @Delete(':id')
  removeEmployee(
    @Param('id') id: string,
  ) {
    const employee =
      this.employeeService.remove(
        Number(id),
      );

    if (!employee) {
      throw new NotFoundException(
        `Employee ${id} not found`,
      );
    }

    return employee;
  }
}