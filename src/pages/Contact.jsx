export default function Contact() {
  return (
    <div className="contact">
      <h1>Contact Us</h1>
      <form>
        <label>Name:</label>
        <input type="text" required />
        <label>Email:</label>
        <input type="email" required />
        <label>Message:</label>
        <textarea required></textarea>
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
