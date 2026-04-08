import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BooleanFeatureFlagDirective } from '@openfeature/angular-sdk';

@Component({
  selector: 'app-root',
  imports: [BooleanFeatureFlagDirective],
  templateUrl: "./app.html",
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class App {
}
