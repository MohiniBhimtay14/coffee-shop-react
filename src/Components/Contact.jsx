function Contact() {

  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Message sent!");
  }

  return (
    <section id="contact" className="contact">

      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit}>

        <input type="text" placeholder="Your Name" required/>

        <input type="email" placeholder="Email" required/>

        <textarea placeholder="Message"></textarea>

        <button type="submit">Send</button>

      </form>

    </section>
  );
}

export default Contact;