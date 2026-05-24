import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CheckIcon } from '../check-icon/check-icon';

@Component({
  selector: 'lp-getting-started',
  imports: [CheckIcon],
  templateUrl: './getting-started.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GettingStarted {

}
