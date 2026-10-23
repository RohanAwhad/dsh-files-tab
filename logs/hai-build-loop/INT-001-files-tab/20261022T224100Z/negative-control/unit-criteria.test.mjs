import { test } from 'node:test';
const ids = ['T-U-01','T-U-02','T-U-03','T-U-04','T-U-05','T-U-07','T-U-08','T-U-09','T-U-10','T-U-11','T-U-12','T-U-13','T-U-14','T-U-15','T-U-16','T-U-17'];
const skip = process.env.CONTROL_SKIP === '1';
for (const id of ids) test(id + ' control', { skip }, () => {});
