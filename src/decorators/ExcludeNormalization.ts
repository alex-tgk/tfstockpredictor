import PropertiesExcludedFromNormalization from '../models/Normalization/PropertiesExcludedFromNormalization';

function ExcludeNormalization<T>(target: T, propertyName: string):void {
  PropertiesExcludedFromNormalization.addProperty(propertyName);
}

export default ExcludeNormalization;
