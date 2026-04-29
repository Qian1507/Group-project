import "./Contacts.css";
import { useState } from "react";

const Contacts = () => {

  const [selectedContact, SetSelectedContact] = useState<Contact | null>(null)

  interface Contact {
    Name: string,
    Role: string,
    Mail: string,
    Number: string
  }

  const contactsArr: Contact[] = [
    {Name: "Hilal", Role: "Chef", Mail: "HilalChef@mail.se", Number: "012 345 67 89"},
    {Name: "Malin", Role: "Order Hanterare", Mail: "MalinOrder@mail.se", Number: "987 654 32 21"},
    {Name: "Erik", Role: "Kund Support", Mail: "ErikSupport@mail.se", Number: "123 123 12 12"},
    {Name: "Jens", Role: "Kampanjer", Mail: "JensKampanj@mail.se", Number: "080 123 21 21"},
    {Name: "Tom", Role: "Handledare", Mail: "TomHandledare@mail.se", Number: "070 123 14 41"},
    {Name: "Anders", Role: "Agila Metoder", Mail: "AndersAgil@mail.se", Number: "043 123 76 92"},
  ]

  return (
    <div>
      <h1 className="contacts-h1"> Kontakta oss</h1>

      <div className="contacts-container">
          {contactsArr.map(kontakt => (
            <div key={kontakt.Name} onClick={() => SetSelectedContact(kontakt)}>
              <h2>{kontakt.Name}</h2>
              <h3>{kontakt.Role}</h3>
              <p>{kontakt.Mail}</p>
              <p>{kontakt.Number}</p>
            </div>
          ))}
      </div>

          {selectedContact && (
            <div className="contactModal" onClick={() => SetSelectedContact(null)}>
              <div className="modalCard" onClick={(e) => e.stopPropagation()}>
                <h2>{selectedContact.Name}</h2>
                <h3>{selectedContact.Role}</h3>
                <a href={`mailto:${selectedContact.Mail}`} title={`${selectedContact.Mail}`}>{selectedContact.Mail}</a>
                <p>{selectedContact.Number}</p>
                <button onClick={() => SetSelectedContact(null)}>stäng</button>
              </div>
            </div>
          )}

    </div>
  );
};

export default Contacts;
