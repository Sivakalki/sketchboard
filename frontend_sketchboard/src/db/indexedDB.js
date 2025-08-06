import { openDB } from "idb";

export const initDB = async () =>
    openDB('sketchboard-db', 1, {
        upgrade(db) {
            db.createObjectStore('drafts', { keyPath: 'id', autoIncrement: true });
        },
    });

export const addDraft = async (data) => {
    const db = await initDB();
    await db.put('drafts', data);
};

export const getDrafts = async () => {
    const db = await initDB();
    return await db.getAll('drafts');
};