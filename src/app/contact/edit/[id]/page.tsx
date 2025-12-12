import ContactForm from '@/app/_components/ContactForm';
import { updateContactAction } from '@/app/actions/contact';
import { getContactById } from '@/app/api/contact';
import { use } from 'react';

const EditContactPage = ({params}: {params: Promise<{ id: string }>}) => {
    const { id } =  use(params);
    const contact =  use(getContactById(id)); 
    return (
        <div className='max-w-md mx-auto p-6 bg-white rounded-lg shadow-md'>
            <h1 className='text-2xl fontbold mb-6'>Edit contact
                <ContactForm action={updateContactAction} contact={contact} />
            </h1>
        </div>
    );
}

export default EditContactPage; 