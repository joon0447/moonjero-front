import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { url } from '../function/url.jsx';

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
        const email = urlParams.get('email');

        if (id && platformId && platform) {
            const userData = {
                id,
                platformId,
                platform,
                email
            };
            setUser(userData);
            setIsAuthenticated(true);
            localStorage.setItem('user', JSON.stringify(userData));
            
            // URL 파라미터 제거하고 홈으로 리다이렉트
            window.history.replaceState({}, document.title, window.location.pathname);
            navigate('/');
        } else {
            // 로컬 스토리지에서 사용자 정보 확인
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
                setIsAuthenticated(true);
            }
        }
    }, [navigate]);

    const logout = async () => {
        try {
            await fetch(`${url}/api/oauth/logout`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('user');
            setUser(null);
            setIsAuthenticated(false);
            navigate('/');
        }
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