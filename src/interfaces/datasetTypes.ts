// Variable Types
export type ItemType =
    | 'string'
    | 'integer'
    | 'float'
    | 'double'
    | 'decimal'
    | 'boolean'
    | 'date'
    | 'time'
    | 'datetime'
    | 'URI';

// Target Variable Types
export type ItemTargetType = 'integer' | 'decimal';

// Type of returned Object from getData
export type ItemDataObject = {
    [name: string]: string | number | boolean | null;
};

// The first item in the data array needs to be a number (itemGroupDataSeq)
export type ItemDataArray = Array<string | number | boolean | null>;

// Source System interface
export interface SourceSystem {
    name: string;
    version: string;
}

export interface DatasetColumnMetadata {
    itemOID: string;
    name: string;
    label?: string;
    dataType?: string;
    length?: number;
    displayFormat?: string;
}

export interface DatasetFileMetadata {
    name: string;
    label?: string;
    filePath?: string;
    fileFormat?: string;
    fileFormatVersion?: number;
    records: number;
    CreationDateTime?: number;
    ModifiedDateTime?: number;
    columns: DatasetColumnMetadata[];
    sourceSystem?: {
        name: string;
        version?: string;
    };
    encoding?: string;
    compression?: string;
    tableLabel?: string;
    is64Bit?: boolean;
}

// Definition for Variable in the Dataset
export interface ItemDescription {
    itemOID: string;
    name: string;
    label: string;
    dataType: ItemType;
    targetDataType?: ItemType;
    length?: number;
    displayFormat?: string;
    keySequence?: number;
}

// Definition for Dataset-JSON
export interface Dataset {
    datasetJSONCreationDateTime: string;
    datasetJSONVersion: string;
    records: number;
    name: string;
    label: string;
    columns: Array<ItemDescription>;
    rows: Array<ItemDataArray>;
    dbLastModifiedDateTime?: string;
    fileOID?: string;
    originator?: string;
    sourceSystem?: SourceSystem;
    studyOID?: string;
    metaDataVersionOID?: string;
    metaDataRef?: string;
    itemGroupOID?: string;
}

export type DatasetMetadata = Omit<Dataset, 'rows'>;
export type MetadataAttributes = keyof DatasetMetadata;
export type ParsedAttributes = {
    [name in MetadataAttributes]: boolean;
};
export type DataType = 'array' | 'object';
export interface UniqueValues {
    [name: string]: {
        values: (string | number | boolean | null)[];
        counts: { [name: string]: number };
    };
}

export interface RawColumnDescription {
    itemOID: string;
    name: string;
    label: string;
    dataType: string;
    length?: number;
    displayFormat?: string;
}