import ArrayUtils from '../utils/ArrayUtils';
import { IDataType } from './IDataType';
import DataSlice, { SliceShape } from './DataSlice';
import StockFactory from './StockFactory';
import IFactory from './IFactory';

interface IDataSet<T extends IDataType<any>, V> {
    nModels: number;
    nTests: number;
    constructors: Array<ConstructorParameters<any>>;
    modelTestRatio: number;
    sliceShape: SliceShape;
    slices: Array<DataSlice<V>>;
    sources: Array<T>;
    Sync(): Promise<void>;
}

type r0Tuple = [number, number]

class DataSet<T extends IDataType<V>, V> implements Partial<IDataSet<T, V>> {
    public nModels: number;
    public nTests: number;
    public modelTestRatio: number;
    public sliceShape: r0Tuple;
    public constructors: Array<ConstructorParameters<any>>;
    public promises: Array<Promise<void>>;
    public sources: Array<T>;
    public slices: Array<DataSlice<V>>
    private sourceFactory: IFactory<T>;

    constructor(factory: IFactory<T>) {
      this.sourceFactory = factory;
      this.promises = [];
      this.sources = [];
      this.slices = [];
      this.constructors = [];
      this.nModels = 0;
      this.nTests = 0;
      this.sliceShape = [0, 0];
      this.modelTestRatio = 5;
    }

    public WithConstructors(constructors: Array<ConstructorParameters<any>>): ThisType<this> {
      this.constructors = constructors;
      return this;
    }

    public WithModelTestShape([models, tests]: r0Tuple): ThisType<this> {
      this.nModels = models;
      this.nTests = tests;
      return this;
    }

    public WithModelToTestRatio(total: number, ratio: number): ThisType<this> {
      this.modelTestRatio = ratio;
      this.nTests = Math.floor(total / ratio);
      this.nModels = total = this.nTests;
      return this;
    }

    public ConstructSourceData(): void {
      this.promises.push(this.createSources());
    }

    private async createSources(): Promise<void> {
      for (const item of this.constructors) {
        this.sources.push(this.sourceFactory.create(item));
      }
    }

    public async LoadSourceDataAsync(): Promise<void> {
      await Promise.all(this.promises);
      for (const source of this.sources) {
        this.promises.push(source.sync());
      }
    }

    public async LoadSlicesAsync(): Promise<void> {
      await Promise.all(this.promises);
      for (const source of this.sources) {
        const sourcePromise = await source.getDataSlicesAsync(this.sliceShape);
        this.slices.push(...sourcePromise);
        this.promises.push();
      }
    }

    public async NormalizeAsync(): Promise<void> {
      await Promise.all(this.promises);
      for (const slice of this.slices) {
        this.promises.push(slice.normalizeAsync());
      }
    }

    public Randomize(): ThisType<this> {
      if (!this.constructors) {
        throw new Error('Constructors must first be supplied.');
      }
      ArrayUtils.Shuffle(this.constructors);
      return this;
    }

    public WithSlices(shape: [number, number]): ThisType<this> {
      this.sliceShape = shape;
      return this;
    }

    public async Sync(): Promise<void> {
      await Promise.all(this.promises);
    }
}

export default DataSet;

/*
const set = new DataSetBuilder(StockFactory.Instance)
    .WithConstructors(symbolList)
    .WithSourceSetSize(400)
    .WithModelTestRatio(10)
    .WithSlices([30,5])
    .Randomized()
    .ConstructSourceData()
    .LoadSourceDataAsync()
    .LoadSlicesAsync()
    .NormalizeAsync()
*/

