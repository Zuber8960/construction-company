// src/components/ContactForm.js
import React from 'react';
import './ContactForm.css';

const ContactForm = () => (
<section className="contact">
    <h2>Get in Touch</h2>
    <div id="contact-form">
      <form action="https://formspree.io/f/mldejaal" method="POST" id='form'>
        <label>
          Your email:
          <input type="email" name="email" />
        </label> Subect:
            <input name="subject" />
        <label>
        </label>
        <label>
          Your message:
          <textarea name="message"></textarea>
        </label>
        <button type="submit">Send</button>
      </form>
    </div>
    </section>
);

export default ContactForm;

// Make sure to run npm install @formspree/react
// For more help visit https://formspr.ee/react-help

// import React from 'react';
// import { useForm, ValidationError } from '@formspree/react';

// function ContactForm() {
//   const [state, handleSubmit] = useForm("mldejaal");
//   if (state.succeeded) {
//       return <p>Thanks for joining!</p>;
//   }
//   return (
//     <form onSubmit={handleSubmit}>
//       <label htmlFor="email">
//         Email Address
//       </label>
//       <input
//         id="email"
//         type="email" 
//         name="email"
//       />
//       <ValidationError 
//         prefix="Email" 
//         field="email"
//         errors={state.errors}
//       />
//       <textarea
//         id="message"
//         name="message"
//       />
//       <ValidationError 
//         prefix="Message" 
//         field="message"
//         errors={state.errors}
//       />
//       <button type="submit" disabled={state.submitting}>
//         Submit
//       </button>
//     </form>
//   );
// }

// export default ContactForm;
