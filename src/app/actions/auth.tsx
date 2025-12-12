"use server"
import {redirect} from 'next/navigation'
import { UserType } from '../_types/user'
import axios from 'axios'
import { clearSession, setSession } from '../_lib/session'

const API_URL="http://localhost:8000"

export const loginAction = async (formData: FormData) => {
    try {
       const response = await axios.get(
        `${API_URL}/users?email=${formData.get('email')}&password=${formData.get('password')}`,
       )
       const user: UserType = response.data[0];
       if (!user) throw new Error('Invalid credentials');
       //set user in the cookies
       await setSession({id: user.id, email: user.email, name: user.name}); 
    }
    catch (error) {
        throw new Error("Login failed");
    }
    redirect("/contact")
}

export const logoutAction = async () => {
    await clearSession();
    redirect("/login") 
}
 




