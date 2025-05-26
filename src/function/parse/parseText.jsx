import { url } from "../url";

export const parseText = async (file) => {
    try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch(`${url}/api/parse/text`, {
            credentials: 'include',
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('서버 응답이 올바르지 않습니다.');
        }

        return await response.json();
    } catch (error) {
        console.error('문제 생성 중 오류가 발생했습니다:', error);
        throw error;
    }
}
