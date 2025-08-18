import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSession } from '../../../context/SessionContext';
import LoginForm from '../components/LoginForm'

function LoginPage() {

    const navigate = useNavigate();
    const { login } = useSession();

    const handleLoginSuccess = (userData) => {
        console.log(userData);
        login(userData);
    }
    return <LoginForm />
}

export default LoginPage