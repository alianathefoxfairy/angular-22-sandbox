import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-eager',
  styleUrl: './eager.scss',
  templateUrl: './eager.html',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class Eager {
  get renderCheck():string {
    console.log('Eager: Template evaluated');
    return 'Eager: I am checked whenever angular checks my component'    
  }
}
