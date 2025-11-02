const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn more about our MERN stack application and what we offer
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            We are dedicated to building modern, scalable, and secure web applications
            using the MERN stack. Our goal is to provide a robust template that can be
            adapted for various use cases and problem statements.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            This application showcases best practices in full-stack development,
            including authentication, state management, responsive design, and RESTful
            API architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">What We Use</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span><strong>React + Vite:</strong> Fast and modern frontend development</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span><strong>Tailwind CSS:</strong> Responsive and beautiful UI design</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span><strong>Redux Toolkit:</strong> Efficient state management</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span><strong>Express.js:</strong> Robust backend framework</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span><strong>MongoDB:</strong> Flexible NoSQL database</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span><strong>JWT:</strong> Secure authentication system</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Features</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span>User authentication and authorization</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span>Protected routes and private pages</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span>Responsive design for all devices</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span>RESTful API architecture</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span>React hooks for modern development</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 font-bold mr-2">✓</span>
                <span>Production-ready code structure</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-primary-600 text-white rounded-lg shadow-lg p-8 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-xl mb-6">
            Join us today and experience the power of modern web development
          </p>
          <a
            href="/signup"
            className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg text-lg font-semibold transition duration-150 inline-block"
          >
            Create an Account
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
