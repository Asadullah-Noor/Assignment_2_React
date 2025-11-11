import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("All fields are required!");
      return;
    }
    alert("Message submitted successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="p-6 bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto flex flex-col gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="p-3 rounded-md border border-gray-300 bg-white text-gray-900 
                     dark:bg-gray-800 dark:text-white dark:border-gray-700 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="p-3 rounded-md border border-gray-300 bg-white text-gray-900 
                     dark:bg-gray-800 dark:text-white dark:border-gray-700 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
        />
        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          className="p-3 rounded-md border border-gray-300 bg-white text-gray-900 
                     dark:bg-gray-800 dark:text-white dark:border-gray-700 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
          rows="4"
        ></textarea>

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-md transition-colors duration-300"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
