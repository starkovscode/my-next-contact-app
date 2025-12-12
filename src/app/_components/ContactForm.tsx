"use client";
import { useActionState, useEffect } from 'react';
import { ContactType } from '../_types/contact';
import { useRouter } from 'next/navigation';

type ContactFormProps = { 
    action : (prevState: any, formData: FormData) => Promise<any>;
    contact?: ContactType;
}

const ContactForm = ({action, contact}: ContactFormProps) => {
    const [state, formAction] = useActionState(action,null);
    const router = useRouter();

    useEffect(() => {
        if (state?.success) {
            router.push('/contact');
        } 
    }, [state, router]);

    return (
          <form action={formAction} className='space-x-4'>
            <input type="hidden" name="id" value={contact?.id} />
            <div>
                <label htmlFor="name" className='block text-sm font-medium text-gray-700'>Name:</label>
                <input 
                    type="text"
                    name="name" 
                    defaultValue={contact?.name || ""}
                    placeholder="Enter the name"
                    className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2' 
                    required
                 />
            </div>
            <div>
                <label htmlFor="name" className='block text-sm font-medium text-gray-700'>Email:</label>
                <input 
                    type="email"
                    name="email" 
                    defaultValue={contact?.email || ""}
                    placeholder="Enter the email"
                    className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2' 
                    required
                 />
            </div>
            {state?.error && (
                <p className='text-red-500 mt-2'>{state.error}</p>
            )}
            <button type='submit' className='mt-3 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'>
                Save contact
            </button>
          </form>
     )
}

export default ContactForm;