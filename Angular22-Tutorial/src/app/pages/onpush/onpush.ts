import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-onpush',
  styleUrl: './onpush.scss',
  templateUrl: './onpush.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Onpush {
  count = input(0)
  
  get renderCheck():string {
    console.log('OnPush: Template evaluated');
    return 'OnPush: I am checked initially and skipped when no relavent changes occur'    
  }
}
