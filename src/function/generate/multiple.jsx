import { url } from "../url";

export const generateMultiple = async (text, fileData) => {
    try {
        const response = await fetch(`${url}/api/generate/multiple`, {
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
        console.error('객관식 문제 생성 중 오류가 발생했습니다:', error);
        throw error;
    }
}
