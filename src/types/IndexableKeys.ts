import KeysMatching from './KeysMatching';

type IndexableKeys<T> = KeysMatching<T, keyof any>;

export default IndexableKeys;
