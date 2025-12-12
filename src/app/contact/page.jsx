import { getContacts } from "../api/contact";
import { getSession } from "../_lib/session";
import { ContactList } from '../_components/ContactList';

const ContactPage = async () => {
    const user = await getSession();
    if (!user) {
        return (
            <div>
                <h1>
                    Please{" "}
                    <a href="/login" className='text-blue-600 hover: underline'>log in</a>
                    {" "}to view contact information.
                </h1>
            </div>
        );
    }
    const contacts = await getContacts(user?.id);
    if (!contacts || contacts.length === 0) {
        return (
            <div>
                <h1>
                    Please{" "}
                    <a href="/contact/new" className='text-blue-600 hover: underline'>Add contact</a>
                    {" "}to your contact list
                </h1>
            </div>
        )
    }
    return (
        <div className="mt-4 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-semibold">Your Contacts</h1>
            <a
                href="/contact/new"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
            >
                Add Contact
            </a>
        </div>
        <ContactList contacts={contacts} />
    </div>
    )
   
}

export default ContactPage;