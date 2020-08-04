import { DateUtils } from '../utils/DateUtils';
import Quantize from '../decorators/Quantize';
import ExcludeNormalization from '../decorators/ExcludeNormalization';

export interface IPriceTick {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  date?: Date;
  time: number;
}

export interface IPriceTickConstructor extends Omit<IPriceTick, 'time'> {
  time: string
}

export default class PriceTick implements IPriceTick {
  public open: number;
  public high: number;
  public low: number;
  public close: number;
  public volume: number;
  @Quantize
  @ExcludeNormalization
  public time: number;
  @ExcludeNormalization
  public date?: Date;
  constructor({
    open, high, low, close, volume, time, date,
  }: IPriceTickConstructor) {
    this.open = open ?? 0;
    this.high = high ?? 0;
    this.low = low ?? 0;
    this.close = close ?? 0;
    this.volume = volume ?? 0;
    this.time = time ? DateUtils.GetMinutesSinceOpen(time) : 0;
    this.date = date ?? new Date();
  }
}

