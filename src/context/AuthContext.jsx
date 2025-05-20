import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // URL에서 로그인 정보 확인
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');
        const platformId = urlParams.get('platformId');
        const platform = urlParams.get('platform');
        const access_token = urlParams.get('access_token');
        const email = urlParams.get('email');

        if (id && platformId && platform && access_token) {
            const userData = {
                id,
                platformId,
                platform,
                email
            };
            setUser(userData);
            setIsAuthenticated(true);
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('access_token', access_token);
            
            // URL 파라미터 제거하고 홈으로 리다이렉트
            window.history.replaceState({}, document.title, window.location.pathname);
            navigate('/');
        } else {
            // 로컬 스토리지에서 사용자 정보 확인
            const storedUser = localStorage.getItem('user');
            const token = localStorage.getItem('access_token');
            if (storedUser && token) {
                setUser(JSON.parse(storedUser));
                setIsAuthenticated(true);
            }
        }
    }, [navigate]);

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('access_token');
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}; 