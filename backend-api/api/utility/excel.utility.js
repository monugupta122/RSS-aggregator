const xlsx = require("xlsx");

async function exportExcel(rows, fileName = "ExportedData") {
    try {
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.aoa_to_sheet(rows);
        xlsx.utils.book_append_sheet(wb, ws, fileName);
        const buffer = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });
        return buffer;
    } catch (err) {
        console.log(err?.message);
        return [];
    }
}

module.exports = { exportExcel };