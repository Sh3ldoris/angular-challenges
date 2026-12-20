import { Pipe, PipeTransform } from '@angular/core';

const calculateFibonacci = (num: number): number => {
  if (num === 1 || num === 2) {
    return 1;
  }
  return calculateFibonacci(num - 1) + calculateFibonacci(num - 2);
};

@Pipe({
  name: 'fibonacci',
  pure: true,
  standalone: true,
})
export class FibonacciPipe implements PipeTransform {
  transform(value: number): number {
    return calculateFibonacci(value);
  }
}
