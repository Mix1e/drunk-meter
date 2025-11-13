import {Component, computed, signal, WritableSignal} from '@angular/core';
import {Drink} from './components/drink/drink';
import {DrunkUnit} from './core/models/drunk-unit.class';
import {AlcoholCalculator} from './core/models/alcohol-calculator.class';
import {Toolbar} from 'primeng/toolbar';
import {Button} from 'primeng/button';

@Component({
  selector: 'app-root',
  imports: [Drink, Toolbar, Button],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('drunk-meter');

  readonly drunkUnits: WritableSignal<DrunkUnit[]> = signal([
    new DrunkUnit(
      'Пиво',
      5.2,
      470
    ),
        new DrunkUnit(
      'Gsdf',
      5.2,
      470
    ),
        new DrunkUnit(
      'asdas',
      5.2,
      470
    ),

  ])

  drunkLevel = computed(
    () => AlcoholCalculator.getLevel(this.drunkUnits())
  )

  addUnit(): void {
    this.drunkUnits.update(
      (units: DrunkUnit[]) => [...units, new DrunkUnit(
        'New',
        123,123, 2
      )]
    )
  }

  deleteUnit(key: string): void {
    this.drunkUnits.update(
      (units: DrunkUnit[]) => units.filter(unit => unit.getKey() !== key),
    )
  }

  changeCount(unit: DrunkUnit, count: number, index: number): void {
    this.drunkUnits.update(
      (units: DrunkUnit[]) => {
        units[index].setCount(count)
        return units
      },
    )
  }
}
