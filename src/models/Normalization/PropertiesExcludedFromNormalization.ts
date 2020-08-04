type Index = string | symbol | number

class PropertiesExcludedFromNormalization {
    private static excludedNormalizerProps: Array<Index> = [];

    static addProperty(key: Index): void {
      this.excludedNormalizerProps.push(key);
    }

    static includesProperty(key: Index): boolean {
      return this.excludedNormalizerProps.includes(key);
    }
}

export default PropertiesExcludedFromNormalization;
