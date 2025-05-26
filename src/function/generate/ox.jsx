import { url } from "../url";

export const generateOx = async (text, fileData) => {
    try {
        const response = await fetch(`${url}/api/generate/ox`, {
            credentials: 'include',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text, fileData })
        });


        if (!response.ok) {
            throw new Error('서버 응답이 올바르지 않습니다.');
        }
        
        const result = await response.json();

        return result;
    } catch (error) {
        throw error;
    }
}
