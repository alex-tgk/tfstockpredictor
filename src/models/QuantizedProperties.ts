type Index = string | symbol | number

class QuantizedProperties {
    private static quantizedProps: Array<Index> = [];

    static addProperty(key: Index): void {
      this.quantizedProps.push(key);
    }

    static includesProperty(key: Index): boolean {
      return this.quantizedProps.includes(key);
    }
}

export default QuantizedProperties;
