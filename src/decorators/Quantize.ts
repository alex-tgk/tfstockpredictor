import QuantizedProperties from '../models/QuantizedProperties';

function Quantize<T>(target: T, propertyName: string):void {
  QuantizedProperties.addProperty(propertyName);
}

export default Quantize;
