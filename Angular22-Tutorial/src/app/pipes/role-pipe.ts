import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'role',
})
export class RolePipe implements PipeTransform {
  transform(value: string): string {
    const roles: Record<string,string>={
      developer: 'Software Developer',
      support: 'IT Support Specialist',
      accounting: 'Level 1 Accountant'
    }

    return roles[value] ?? value
  }
}
