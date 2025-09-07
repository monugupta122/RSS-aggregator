function sumAllKeys(data) {
    const totals = {};

    for (const item of data) {
        for (const key in item) {
            if (!Object.prototype.hasOwnProperty.call(item, key)) continue;

            const val = item[key];
            const parsed = typeof val === 'number' && isFinite(val) ? val : 0;

            if (!totals.hasOwnProperty(key)) {
                totals[key] = 0;
            }

            totals[key] += parsed;
        }
    }

    return totals;
}


exports.sumAllKeys = sumAllKeys;