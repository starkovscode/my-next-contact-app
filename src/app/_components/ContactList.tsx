import { ContactType } from '../_types/contact';
import Link from 'next/link';
import { FiEdit } from 'react-icons/fi';
import DeleteButton from './DeleteButton';
import { deleteContactAction } from '../actions/contact';

export const ContactList = ({contacts}: {contacts: ContactType[] }) => {
    return (
        <div className='space-y-4 ax-w-4xl mx-auto'>
            {contacts.map((contact) => (
                <div key={contact.id} className='flex p-4 items-center border rounded-lg shadow-sm hover:shadow-md transition-shadow'>
                    <div>
                        <h2 className='text-lg font-semibold'>{contact.name}</h2>
                        <p>{contact.email}</p>
                    </div>
                    <div className='flex items-center self-center gap-3 ml-auto'>
                        <Link href={`/contact/edit/${contact.id}`} className='flex items-center text-blue-600 gap-2 px-3 py-1 border border-blue-300 rounded-md hover:border-blue-400 hover:bg-blue-100' >
                            <FiEdit className='text-blue-600'></FiEdit>
                            <span>Edit</span>

                        </Link>
                        <DeleteButton action={deleteContactAction} contact={contact} />
                    </div>
                </div>
            ))}
        </div>
    )
}
    