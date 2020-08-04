interface IFactory<T> {
    create(symbol: any): T;
}

export default IFactory;
