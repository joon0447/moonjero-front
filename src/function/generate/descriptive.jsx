import { url } from "../url";

export const generateDescriptive = async (text, fileData) => {
    try {
        const response = await fetch(`${url}/api/generate/descriptive`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text, fileData })
        });

        console.log(fileData.fileName);
        console.log(fileData.pageCount);
        console.log(fileData.fileSize);

        if (!response.ok) {
            throw new Error('서버 응답이 올바르지 않습니다.');
        }
        
        const result = await response.json();
        console.log('생성된 문제:', result);
        return result;
    } catch (error) {
        console.error('서술형 문제 생성 중 오류가 발생했습니다:', error);
        throw error;
    }
}
