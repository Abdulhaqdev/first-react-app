const contacts = [
  {
    id: 1,
    img: "https://randomuser.me/api/portraits/men/1.jpg",
    lastMessage: "See you tomorrow!",
    contactName: "Ali Karimov",
    isMarried: false,
    time: "9:39 am",
    isRead: true,
  },
  {
    id: 2,
    img: "https://randomuser.me/api/portraits/women/2.jpg",
    lastMessage: "Send me the documents please.",
    contactName: "Malika Usmonova",
    isMarried: true,
    time: "9:44 am",
    isRead: false,
  },
  {
    id: 3,
    img: "https://randomuser.me/api/portraits/men/3.jpg",
    lastMessage: "Let's call later.",
    contactName: "Javohir Tursunov",
    isMarried: false,
    time: "9:50 am",
    isRead: true,
  },
  {
    id: 4,
    img: "https://randomuser.me/api/portraits/women/4.jpg",
    lastMessage: "I'm on my way.",
    contactName: "Sabina Rahimova",
    isMarried: true,
    time: "9:30 am",
    isRead: true,
  },
  {
    id: 5,
    img: "https://randomuser.me/api/portraits/men/5.jpg",
    lastMessage: "Got it 👍",
    contactName: "Bekzod Xasanov",
    isMarried: false,
    time: "9:32 am",
    isRead: true,
  },
];

const ContactItem = ({ contact }) => {
  return (
    <div className="flex items-center gap-4 p-4 hover:bg-gray-800/50 transition-colors cursor-pointer">

      <div className="relative">
        <img
          src={contact.img}
          alt={contact.contactName}
          className="w-14 h-14 rounded-full object-cover"
        />
      </div>


      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-white text-base">
          {contact.contactName}
        </h3>
        <p className="text-sm text-gray-400 truncate flex items-center gap-1">
          {contact.isRead && (
            <span className="text-cyan-400">
              <svg className="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
          )}
          {contact.lastMessage}
        </p>
      </div>


      <div className="text-sm text-gray-500">
        {contact.isMarried ? "Married" : "Single"}
      </div>
    </div>
  );
};

const ContactList = () => {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-white mb-6">Contacts</h2>
      <div className="bg-dark-card rounded-2xl overflow-hidden divide-y divide-gray-800">
        {contacts.map((contact) => (
          <ContactItem key={contact.id} contact={contact} />
        ))}
      </div>
    </section>
  );
};

export default ContactList;
