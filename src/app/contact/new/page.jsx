import {createContactAction} from '../../actions/contact';
import ContactForm from '../../_components/ContactForm';

const NewContactPage = () => {
    return (
        <div className='max-w-md mx-auto p-6 bg-white rounded-lg shadow-md'>
            <h1 className='text-2xl fontbold mb-6'>
                <ContactForm action={createContactAction} />
            </h1>
        </div>
    );
}

export default NewContactPage;