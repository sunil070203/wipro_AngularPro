import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'multipleof5'
})
export class Multipleof5Pipe implements PipeTransform {

  transform(value : number ): number {
    return value*5;
  }

}
