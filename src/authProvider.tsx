import { useEffect, useState } from "react";
import CONF from "./config.json"
const createTokenProvider = () => {

    /* Implementation */
    let _token : { accessToken: string, refreshToken: string } = null;

    try {
        _token = JSON.parse(localStorage.getItem('REACT_TOKEN_AUTH')) || null;

    } catch (error) {
        _token = null
    }
    
    const getExpirationDate = (jwtToken?: string): number | null => {
        if (!jwtToken) {
            return null;
        }
    
        const jwt = JSON.parse(atob(jwtToken.split('.')[1]));
    
        // multiply by 1000 to convert seconds into milliseconds
        return jwt && jwt.exp && jwt.exp * 1000 || null;
    };

    const isExpired = (exp?: number) => {
        if (!exp) {
            return false;
        }
    
        return Date.now() > exp;
    };

    const getToken = async () => {
        if (!_token) {
            return null;
        }
    
        if (isExpired(getExpirationDate(_token.accessToken))) {
            const headers = {Authorization: `Bearer ${_token.refreshToken}`}
            const updatedToken = await fetch(CONF.baseUrl+'token-refresh/', {
                method: 'POST',
                body: _token.refreshToken,
                headers: headers
            } )
                .then(r => r.json());
            updatedToken["refreshToken"] = _token.refreshToken
            setToken(updatedToken);
        }
    
        return _token && _token.accessToken;
    };
    const revokeToken = async () => {
        if (!_token) {
            return null;
        }
        if (!isExpired(getExpirationDate(_token.refreshToken))) {
            const headers = {Authorization: `Bearer ${_token.refreshToken}`}
            const response = await fetch(CONF.baseUrl+'refresh-revoke/', {
                method: 'DELETE',
                body: null,
                headers: headers
            } )
                .then(r => r.json());
        }
        
        if (!isExpired(getExpirationDate(_token.accessToken))) {
            const headers = {Authorization: `Bearer ${_token.accessToken}`}
            const response = await fetch(CONF.baseUrl+'access-revoke/', {
                method: 'DELETE',
                body: null,
                headers: headers
            } )
                .then(r => r.json());
        }

        
        return _token;
    };
    const isLoggedIn = () => {
        return !!_token;
    };

    let observers: Array<(isLogged: boolean) => void> = [];

    const subscribe = (observer: (isLogged: boolean) => void) => {
        observers.push(observer);
    };
    
    const unsubscribe = (observer: (isLogged: boolean) => void) => {
        observers = observers.filter(_observer => _observer !== observer);
    };

    const notify = () => {
        const isLogged = isLoggedIn();
        observers.forEach(observer => observer(isLogged));
    };

    const setToken = (token: typeof _token) => {
        if (token) {
            localStorage.setItem('REACT_TOKEN_AUTH', JSON.stringify(token));
        } else {
            localStorage.removeItem('REACT_TOKEN_AUTH');
        }
        _token = token;
        notify();
    };
    
    return {
        getToken,
        isLoggedIn,
        setToken,
        subscribe,
        unsubscribe,
        revokeToken
    };
}
export const createAuthProvider = () => {
    /* Implementation */
    const tokenProvider = createTokenProvider();
    const login: typeof tokenProvider.setToken = (newTokens) => {
        tokenProvider.setToken(newTokens);
    };
    
    const logout = async () => {
        await tokenProvider.revokeToken();
        tokenProvider.setToken(null)
    };

    const authFetch = async (input: RequestInfo, init?: RequestInit): Promise<Response> => {
        const token = await tokenProvider.getToken();
    
        init = init || {};
    
        init.headers = {
            ...init.headers,
            Authorization: `Bearer ${token}`,
        };
    
        return fetch(input, init);
    };
    
    const useAuth = () => {
        const [isLogged, setIsLogged] = useState(tokenProvider.isLoggedIn());
    
        useEffect(() => {
            const listener = (newIsLogged: boolean) => {
                setIsLogged(newIsLogged);
            };
    
            tokenProvider.subscribe(listener);
            return () => {
                tokenProvider.unsubscribe(listener);
            };
        }, []);
    
        return [isLogged];
    };

    return {
        useAuth,
        authFetch,
        login,
        logout,
    }
};


export const {useAuth, authFetch, login, logout} = createAuthProvider();
