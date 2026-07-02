import path from 'path';
const projectRoot = path.resolve(__dirname, '..');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const binding = require('node-gyp-build')(projectRoot);
import {
    createDatasetReader,
    DatasetReader,
    DatasetRData,
} from '../src/index';
import { sampleRDataPath, sampleRdsPath, sampleRows } from './rdataTestData';

test('Factory returns DatasetRData for .RData files', async () => {
    const data = createDatasetReader(sampleRDataPath);

    expect(data).toBeInstanceOf(DatasetRData);
    await expect(data.getMetadata()).resolves.toMatchObject({
        records: 5,
        name: 'sample_dataset',
    });
});

test('Factory returns DatasetRData for .rds files', async () => {
    const data = createDatasetReader(sampleRdsPath);

    expect(data).toBeInstanceOf(DatasetRData);
    await expect(data.getMetadata()).resolves.toMatchObject({
        records: 5,
        name: 'sample',
    });
});

test('Native binding exposes RData and RDS readers', () => {
    expect(typeof binding.readRData).toEqual('function');
    expect(typeof binding.readRDataAsync).toEqual('function');
    expect(typeof binding.readRDataStream).toEqual('function');
    expect(typeof binding.getRDataMetadata).toEqual('function');

    expect(typeof binding.readRds).toEqual('function');
    expect(typeof binding.readRdsAsync).toEqual('function');
    expect(typeof binding.readRdsStream).toEqual('function');
    expect(typeof binding.getRdsMetadata).toEqual('function');
});

test('Generic and explicit readers return the same RData rows', async () => {
    const genericReader = new DatasetReader(sampleRDataPath);
    const explicitReader = new DatasetRData(sampleRDataPath);

    await expect(genericReader.getMetadata()).resolves.toEqual(
        await explicitReader.getMetadata(),
    );

    await expect(
        genericReader.getData({
            start: 0,
            length: 5,
        }),
    ).resolves.toEqual({
        data: sampleRows,
        lastRow: 4,
        endReached: true,
    });
});
