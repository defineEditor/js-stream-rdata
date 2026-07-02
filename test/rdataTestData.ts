import path from 'path';

const dayValue = (year: number, monthIndex: number, day: number): number =>
    Date.UTC(year, monthIndex, day) / 86400000;

export const sampleRDataPath = path.join(__dirname, 'data', 'sample.RData');
export const sampleRdsPath = path.join(__dirname, 'data', 'sample.rds');

export const sampleRows = [
    ['Alfred', 'M', 14, 112.5, true, dayValue(2024, 0, 15)],
    ['Alice', 'F', 13, 84, false, dayValue(2024, 1, 1)],
    ['Barbara', 'F', 13, 98, true, dayValue(2024, 1, 3)],
    ['Carol', 'F', 14, 102.5, null, dayValue(2024, 1, 5)],
    ['Henry', 'M', 14, null, true, dayValue(2024, 1, 7)],
] as const;

export const sampleProjectedObjects = [
    { Weight: 112.5, Name: 'Alfred' },
    { Weight: 84, Name: 'Alice' },
    { Weight: 98, Name: 'Barbara' },
];

export const sampleProjectedRows = [
    [84, 'Alice', 'F'],
    [98, 'Barbara', 'F'],
];
