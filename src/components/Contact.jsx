import React, { Component } from 'react';

class Contact extends Component {
  handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = e.target.elements;

    if (name.value && email.value && message.value) {
      console.log('Form submitted:', {
        name: name.value,
        email: email.value,
        message: message.value,
      });

      e.target.reset(); // Reset form fields
    } else {
      console.log('Please fill in all fields.');
    }
  };

  render() {
    return (
      <>
      <div  id='contact'>
        <h1 className="text-5xl font-serif text-center text-blue-900 mb-16 mt-8">
          Contact Us
        </h1>

        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r ">
          <div className="max-w-lg w-full  rounded-xl shadow-lg p-10 border border-indigo-200">
            <form onSubmit={this.handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here..."
                  rows="5"
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
                ></textarea>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
        </div>
      </>
    );
  }
}

export default Contact;
