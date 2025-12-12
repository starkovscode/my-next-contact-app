// This is the server component for the login page located at /login
import LoginForm from '@/app/_components/LoginForm'
import Link from 'next/link'


const LoginPage = () => {
    return (
        <div className='max-w-md mx-auto bg-whote p-8 rounded-lg shadow-md'>
            <h1 className='text-2xl font-bold mb-6'>
                <LoginForm />
                <p className='mt-4 text-center'>
                    Don't have an acoount? { " "}
                    <Link href="/register" className="text-blue-600 hover:underline">
                        Register
                    </Link>
                </p>
            </h1>
        </div>
    )
}

export default LoginPage