import {Component, input, InputSignal, output} from '@angular/core';
import {Card} from 'primeng/card';
import {Button} from 'primeng/button';
import {FormsModule} from '@angular/forms';
import {InputNumber} from 'primeng/inputnumber';
import {DrunkUnit} from '../../core/models/drunk-unit.class';

export interface DrinkView {
  name: string;
  strength: number;
  volume: number;
}

@Component({
  selector: 'app-drink',
  imports: [
    Card,
    Button,
    FormsModule,
    InputNumber
  ],
  templateUrl: './drink.html',
  styleUrl: './drink.scss',
})
export class Drink {
  drink: InputSignal<DrunkUnit> = input.required();
  change = output<number>();
  delete = output<void>();

  getSubTitle(): string {
    return this.drink().getDescription();
  }

  onDelete(): void {
    this.delete.emit()
  }

  onChange(count: number): void {
    this.change.emit(count);
  }
}
