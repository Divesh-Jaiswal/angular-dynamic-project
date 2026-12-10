import { Pipe, PipeTransform } from '@angular/core';
import { NUMBER_CONST } from 'src/app/constants/number';

@Pipe({
  name: 'formatHuntingArea',
  standalone: true
})
export class FormatHuntingAreaPipe implements PipeTransform {
  transform(value: any): any {
    switch (value) {
      case NUMBER_CONST.ONE:
        return 'Primary';
      case NUMBER_CONST.TWO:
        return 'Secondary';
      case NUMBER_CONST.THREE:
        return 'Third';
      case NUMBER_CONST.FOUR:
        return 'Fourth';
    }
  }

}
