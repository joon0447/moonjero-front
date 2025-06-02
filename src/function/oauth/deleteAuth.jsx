import { url } from "../url";

export const deleteAuth = async () => {
    try {
        const response = await fetch(`${url}/api/oauth/delete`, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) {
            throw new Error('회원 탈퇴 요청이 실패했습니다.');
        }

        return await response.json();
    } catch (error) {
        console.error('회원 탈퇴 중 오류가 발생했습니다:', error);
        throw error;
    }
};
