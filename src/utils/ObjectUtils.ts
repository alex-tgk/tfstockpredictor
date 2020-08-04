/**
 * Returns the values of all properties in object with a key matching {predicate};
 * @param obj
 * @param predicate
 * @returns {*[]}
 */
export function GetValuesWithKeys<ObjectT extends GenericObject>(obj: ObjectT, predicate: (...args: any) => boolean): any[] {
  return Object
    .keys(obj)
    .filter(predicate)
    .map((key) => obj[key]);
}

/**
 * Returns two objects, one with keys inside {keyGroup}, one without.
 * @param obj
 * @param keyGroup
 * @returns {{inclusive: *[], exclusive: *[]}}
 */
export function SplitPropsByKeyGroup<T extends GenericObject, K extends keyof T>(obj: T, keyGroup: K[]): {exclusive: any[], inclusive: any[]} {
  return {
    exclusive: GetValuesWithKeys(obj, (key) => !keyGroup.includes(key)),
    inclusive: GetValuesWithKeys(obj, (key) => keyGroup.includes(key)),
  };
}

/**
 * Returns an array [inclusive, exclusive] split by property names.
 * @param arr
 * @param keyNames
 * @returns {[*, *]}
 */
export function GetPropValuesByKeyGroup<T extends GenericObject, key extends keyof T>(arr: T[], keyNames: key[]): T[][][] {
  const splitArr = arr.map((p) => SplitPropsByKeyGroup(p, keyNames));
  const inclusiveArr = splitArr.map((x) => x.inclusive);
  const exclusiveArr = splitArr.map((x) => x.exclusive);
  return [inclusiveArr, exclusiveArr];
}

/**
 * Takes an array of objects with the same shape and returns
 * an array of values for each key value.
 *
 * [{x1,y1,z1}, {x1,y1,z1}] -> [[x1,x2],[y1,y2],[z1,z2]]
 */
export function ObjectsIntoArrays<T>(arr: T[]): any[][] {
  return arr.reduce((stack : any[][], current: T) => {
    Object
      .values(current)
      .forEach(
        (value, i) => {
          stack[i].push(value);
        },
      );
    return stack;
  }, Object.keys(arr[0]).map(() => []));
}

interface IProjectionFunction {
  <K extends keyof T, T>(key: K, value: T): T
}

/**
 *  Returns a new obj with fn cast on each member.
 */
export function ProjectFn(obj: { [key: string]: any }, fn: IProjectionFunction): { [key: string]: any } {
  const newObj = Object.assign({}, obj);
  for (const [key, value] of Object.entries(obj)) {
    newObj[key] = value && fn(key, value);
  }
  return newObj;
}
