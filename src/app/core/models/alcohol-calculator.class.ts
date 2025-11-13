import {DrunkUnit} from './drunk-unit.class';

export abstract class AlcoholCalculator {
  static getLevel(units: DrunkUnit[]): number {
    return units.reduce(
      (sum, unit) => sum + unit.getDrunkUnit(), 0
    )
  }
}
