import { ObjectsIntoArrays } from '../utils/ObjectUtils';

export default class DataSeries<T> implements Iterable<T> {
  public data: T[];
  constructor(data: T[]) {
    this.data = data;
  }
  get propertyNames(): Array<keyof T> {
    return Object.keys(this.data[0]) as Array<keyof T>;
  }
  getValues<K extends keyof T>(key: K): any[] {
    return this.data.map(
      (tick) => tick[key],
    );
  }
  /**
   * Returns an array of arrays.
   * Each object property will return an array.
   */
  asArray(): any[][]  {
    return ObjectsIntoArrays(this.data);
  }

  public groupedBy(key: keyof T): [DataSeries<T>[], T[keyof T][]] {
    const groups: T[keyof T][] = [];
    let nGroups = 0;
    const groupedData: T[][] = this.data
      .reduce(
        (stack: T[][], vector: T) => {
          if (!groups.includes(vector[key])) {
            groups.push(vector[key]);
            stack.push([]);
            nGroups++;
          }
          stack[nGroups - 1].push(vector);
          return stack;
        }, [],
      );
    return [groupedData.map((group) => new DataSeries<T>(group)), groups];
  }

  public slice(...params: any[]): DataSeries<T> {
    return new DataSeries(this.data.slice(...params));
  }

  *[Symbol.iterator](): Iterator<T> {
    for (let i = 0; i < this.data.length; i++) {
      yield this.data[i];
    }
  }
}
