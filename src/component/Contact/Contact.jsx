import React from 'react'
import './Contact.css'
import message from '../../assets/message.png'
import location from '../../assets/location.jpeg'
import phone from '../../assets/phone.jpeg'
import email from '../../assets/email.jpeg'
import backarrow from '../../assets/backarrow.png'

const Contact = () => {

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "5bdce765-6a8b-4dcf-a871-fda96e3506dd");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send us a Message <img src={message} alt="" /></h3>
        <p>
          We invite you to connect with us through our contact
          form or via the directory below. Your inquiries,
          feedback, and suggestions are highly valued as we
          strive to maintain academic and administrative
          service excellence.
        </p>
        <ul>
          <li><img src={email} alt="" /> ngbedeabdull@gmail.com</li>
          <li><img src={phone} alt="" /> 07060631377</li>
          <li><img src={location} alt="" /> ombi one, Lafia,  Nasarawa State <br />  Nigeria</li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" name='name' placeholder='Enter your name' required />
          <label>Phone Number</label>
          <input type="text" name='phone' placeholder='Enter your phone number' required />
          <label>Write your message here...</label>
          <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
          <button type='submit' className='btn dark-btn'>Submit now <img src={backarrow} alt="" /></button>
        </form>
        <span >{result}</span>
      </div>

    </div>
  )
}

export default Contact
