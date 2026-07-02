import DatasetReader, { DatasetReaderOptions } from './datasetReader';
import { detectDatasetBindingFormat } from './rdataBindings';

class DatasetRData extends DatasetReader {
    constructor(filePath: string, options?: DatasetReaderOptions) {
        super(filePath, {
            ...options,
            format: options?.format ?? detectDatasetBindingFormat(filePath),
        });
    }
}

export default DatasetRData;
export { DatasetRData };
