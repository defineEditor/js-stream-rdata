import DatasetReader from './class/datasetReader';
import DatasetRData from './class/datasetRData';
import { detectDatasetBindingFormat } from './class/rdataBindings';

export function createDatasetReader(
    filePath: string,
    options?: ConstructorParameters<typeof DatasetRData>[1],
): DatasetRData {
    detectDatasetBindingFormat(filePath);
    return new DatasetRData(filePath, options);
}

export default DatasetRData;
export { DatasetReader, DatasetRData };
