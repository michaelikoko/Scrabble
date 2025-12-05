import { axiosInstance } from "./axios-instance";

export async function validateWords(words: string[]): Promise<{ validWords: string[]; invalidWords: string[], isValid: boolean }> {
    const response = await axiosInstance.post('/dictionary/validate', { words });
    if (response.status !== 200) {
        throw new Error(`Failed to validate words: ${response.statusText}`);
    }
    console.log('Validated words:', response.data);
    return response.data.data;
}