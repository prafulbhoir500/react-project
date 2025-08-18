import React from 'react'

import { getAuthStatus } from "../../../services/authApi";

function LoginForm() {
    const handleapi = async () => {
        try {
            const data = await getAuthStatus();
            console.log(data.user); // assuming your /auth/status returns { user: {...} }
        } catch (err) {
            setUser(null);
        } finally {
            //setLoading(false);
        }
    }

    return (
        <div className='bg-white rounded-lg shadow-md w-full max-w-sm mx-auto'>
            <form>
                <div className='pt-6'>
                    <h2 className='text-3xl text-center font-extralight'>Login</h2>
                </div>

                <button type='button' onClick={handleapi}>Get data</button>
            </form>

        </div>
    )
}

export default LoginForm