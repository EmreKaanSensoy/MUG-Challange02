import AsyncStorage from '@react-native-async-storage/async-storage';

export interface PanasResult {
    id: string;
    date: string;
    scores: Record<number, number>;
    positiveScore: number;
    negativeScore: number;
}

export interface FeedingRecord {
    id: string;
    date: string;
    type: 'Meme' | 'Biberon' | 'Mama';
    volume?: number; // mL
    duration?: number; // dk
}

export interface JournalNote {
    id: string;
    date: string;
    text: string;
    moodIndex: number;
}

const PANAS_STORAGE_KEY = '@panas_results';
const FEEDING_STORAGE_KEY = '@feeding_records';
const JOURNAL_STORAGE_KEY = '@journal_notes';



export const savePanasResult = async (scores: Record<number, number>) => {
    try {
        const existingResultsJson = await AsyncStorage.getItem(PANAS_STORAGE_KEY);
        const existingResults: PanasResult[] = existingResultsJson ? JSON.parse(existingResultsJson) : [];

        // Calculation (Optional, but good for history)
        // Positive: 1, 3, 5, 9, 10, 12, 14, 16, 17, 19 (Based on standard PANAS, but we have 5 items)
        // For simplicity, let's just save the total
        let pos = 0;
        let neg = 0;
        // Mock calculation for the 5 items we have
        Object.entries(scores).forEach(([id, score]) => {
            const numericId = parseInt(id);
            if ([1, 3, 4].includes(numericId)) pos += score; // İlgili, Heyecanlı, Güçlü
            if ([2, 5].includes(numericId)) neg += score; // Sıkıntılı, Suçlu
        });

        const newResult: PanasResult = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            scores,
            positiveScore: pos,
            negativeScore: neg,
        };

        const updatedResults = [newResult, ...existingResults];
        await AsyncStorage.setItem(PANAS_STORAGE_KEY, JSON.stringify(updatedResults));
        return true;
    } catch (error) {
        console.error('Error saving PANAS result:', error);
        return false;
    }
};

export const getPanasResults = async (): Promise<PanasResult[]> => {
    try {
        const resultsJson = await AsyncStorage.getItem(PANAS_STORAGE_KEY);
        return resultsJson ? JSON.parse(resultsJson) : [];
    } catch (error) {
        console.error('Error fetching PANAS results:', error);
        return [];
    }
};

export const clearPanasResults = async () => {
    try {
        await AsyncStorage.removeItem(PANAS_STORAGE_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing PANAS results:', error);
        return false;
    }
};

// Feeding Storage
export const saveFeedingRecord = async (record: Omit<FeedingRecord, 'id' | 'date'>) => {
    try {
        const existingDataJson = await AsyncStorage.getItem(FEEDING_STORAGE_KEY);
        const existingData: FeedingRecord[] = existingDataJson ? JSON.parse(existingDataJson) : [];

        const newRecord: FeedingRecord = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            ...record,
        };

        const updatedData = [newRecord, ...existingData];
        await AsyncStorage.setItem(FEEDING_STORAGE_KEY, JSON.stringify(updatedData));
        return true;
    } catch (error) {
        console.error('Error saving feeding record:', error);
        return false;
    }
};

export const getFeedingRecords = async (): Promise<FeedingRecord[]> => {
    try {
        const dataJson = await AsyncStorage.getItem(FEEDING_STORAGE_KEY);
        return dataJson ? JSON.parse(dataJson) : [];
    } catch (error) {
        console.error('Error fetching feeding records:', error);
        return [];
    }
};

export const clearFeedingRecords = async () => {
    try {
        await AsyncStorage.removeItem(FEEDING_STORAGE_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing feeding records:', error);
        return false;
    }
};


// Journal Storage
export const saveJournalNote = async (text: string, moodIndex: number) => {
    try {
        const existingDataJson = await AsyncStorage.getItem(JOURNAL_STORAGE_KEY);
        const existingData: JournalNote[] = existingDataJson ? JSON.parse(existingDataJson) : [];

        const newNote: JournalNote = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            text,
            moodIndex,
        };

        const updatedData = [newNote, ...existingData];
        await AsyncStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(updatedData));
        return true;
    } catch (error) {
        console.error('Error saving journal note:', error);
        return false;
    }
};

export const getJournalNotes = async (): Promise<JournalNote[]> => {
    try {
        const dataJson = await AsyncStorage.getItem(JOURNAL_STORAGE_KEY);
        return dataJson ? JSON.parse(dataJson) : [];
    } catch (error) {
        console.error('Error fetching journal notes:', error);
        return [];
    }
};

export const clearJournalNotes = async () => {
    try {
        await AsyncStorage.removeItem(JOURNAL_STORAGE_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing journal notes:', error);
        return false;
    }
};

const USER_INFO_KEY = '@user_info';

export interface UserInfo {
    babyName: string;
    motherName: string;
}

export const saveUserInfo = async (info: UserInfo) => {
    try {
        await AsyncStorage.setItem(USER_INFO_KEY, JSON.stringify(info));
        return true;
    } catch (error) {
        console.error('Error saving user info:', error);
        return false;
    }
};

export const getUserInfo = async (): Promise<UserInfo | null> => {
    try {
        const info = await AsyncStorage.getItem(USER_INFO_KEY);
        return info ? JSON.parse(info) : null;
    } catch (error) {
        console.error('Error fetching user info:', error);
        return null;
    }
};
