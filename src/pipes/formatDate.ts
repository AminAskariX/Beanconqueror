import { Pipe, PipeTransform } from '@angular/core';

import moment from 'moment';
import { formatSolarHijriDisplay } from '../services/localization/solar-hijri-date';

@Pipe({ name: 'formatDate' })
export class FormatDatePipe implements PipeTransform {
  public transform(value, format, args?: Array<string>): any {
    // SAMPLE - http://jsfiddle.net/kunycrkb/
    try {
      if (value === null || value === undefined || value === '') {
        return '';
      }
      let m: any;

      m = typeof value === 'number' ? moment.unix(value) : moment(value);

      if (format !== undefined) {
        if (format[1] === 'persian') {
          const localized = formatSolarHijriDisplay(m.toDate(), format[0]);
          if (localized !== null) {
            return localized;
          }
        }
        return m.format(format[0]).toString();
      }

      return m.format('llll').toString();
    } catch (ex) {
      return '';
    }
  }
}
