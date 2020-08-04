
export class DateUtils {
  public static MarketOpen: number = new Date().setHours(9, 30).valueOf();
  static MinutesBetween(start: number, end: number): number {
    const delta = Math.abs(end - start);
    return Math.ceil(delta / (1000 * 60));
  }
  public static TimeZoneDelta = 240;
  public static GetMinutesSinceOpen(time: string): number {
    return parseInt(time.slice(0, 2)) * 60 + parseInt(time.slice(3, 5)) - 570 - this.TimeZoneDelta;
  }
}
