export function productFromRow(row) {
    return { id: row.id, created_at: row.created_at };
}
