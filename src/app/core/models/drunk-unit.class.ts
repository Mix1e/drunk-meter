export class DrunkUnit {
    constructor(
      private name: string,
      private strength: number,
      private volume: number,
      private count: number = 0
    ) {

    }

    getName(): string {
      return this.name
    }

    getKey(): string {
      return `${this.name}:${this.strength}:${this.volume}`;
    }

    getDescription(): string {
      return `Спирт: ${this.strength}%, объём: ${this.volume} мл`
    }

    getDrunkUnit(): number {
      return this.strength * this.volume * this.count / 1000;
    }

    getCount(): number {
      return this.count;
    }

    setCount(count: number): void {
      this.count = count;
    }

    drink(count: number = 1): DrunkUnit {
      this.count+=count;
      return this
    }
}
