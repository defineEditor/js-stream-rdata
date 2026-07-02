import path from 'path';
import {
    DatasetFileMetadata,
    ItemDataArray,
} from './../interfaces/datasetTypes';

export type DatasetBindingFormat =
    | 'rdata'
    | 'rds';

export type DatasetStreamBinding = {
    (
        filePath: string,
        chunkSize: number,
        onChunk: (
            rows: ItemDataArray[],
            startRow: number,
        ) => void | boolean | number | { stop?: boolean; rowsUsed?: number },
        startRow?: number,
        selectedColumns?: string[],
    ): { lastRow: number; endReached: boolean };
    (
        filePath: string,
        selectedColumns?: string[],
        selectedRows?: number[],
        startRow?: number,
    ): ItemDataArray[];
};

export type DatasetBindingAdapter = {
    format: DatasetBindingFormat;
    read: (
        filePath: string,
        startRow?: number,
        rowCount?: number,
    ) => ItemDataArray[];
    readAsync: (
        filePath: string,
        startRow?: number,
        rowCount?: number,
    ) => Promise<ItemDataArray[]>;
    readStream: DatasetStreamBinding;
    getMetadata: (filePath: string) => DatasetFileMetadata;
};

const projectRoot = path.resolve(__dirname, '..', '..');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const binding = require('node-gyp-build')(projectRoot);

const DATASET_BINDINGS: Record<DatasetBindingFormat, DatasetBindingAdapter> = {
    rdata: {
        format: 'rdata',
        read: binding.readRData,
        readAsync: binding.readRDataAsync,
        readStream: binding.readRDataStream,
        getMetadata: binding.getRDataMetadata,
    },
    rds: {
        format: 'rds',
        read: binding.readRds,
        readAsync: binding.readRdsAsync,
        readStream: binding.readRdsStream,
        getMetadata: binding.getRdsMetadata,
    },
};

export function getDatasetBinding(
    format: DatasetBindingFormat,
): DatasetBindingAdapter {
    const adapter = DATASET_BINDINGS[format];
    if (adapter === undefined) {
        throw new Error(`Unsupported dataset format ${format}`);
    }
    return adapter;
}

export function detectDatasetBindingFormat(
    filePath: string,
): DatasetBindingFormat {
    const lowerCasePath = filePath.toLowerCase();

    if (lowerCasePath.endsWith('.rdata')) {
        return 'rdata';
    }
    if (lowerCasePath.endsWith('.rds')) {
        return 'rds';
    }

    throw new Error(`Unsupported file format for ${filePath}`);
}