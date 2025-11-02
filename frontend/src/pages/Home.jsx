import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Home = () => {
  const { userInfo } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to MERN App
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            A full-stack application built with MongoDB, Express, React, and Node.js
          </p>
          {!userInfo && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition duration-150 shadow-lg"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="bg-white hover:bg-gray-50 text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold transition duration-150 shadow-lg border-2 border-primary-600"
              >
                Login
              </Link>
            </div>
          )}
          {userInfo && (
            <div className="mt-4">
              <p className="text-2xl text-gray-800 mb-4">
                Welcome back, <span className="font-bold">{userInfo.name}</span>!
              </p>
              <Link
                to="/profile"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition duration-150 shadow-lg inline-block"
              >
                Go to Profile
              </Link>
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-150">
            <div className="text-primary-600 text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast & Modern</h3>
            <p className="text-gray-600">
              Built with the latest technologies and best practices for optimal performance.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-150">
            <div className="text-primary-600 text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Secure</h3>
            <p className="text-gray-600">
              JWT authentication and secure API endpoints to protect your data.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-150">
            <div className="text-primary-600 text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Responsive</h3>
            <p className="text-gray-600">
              Beautiful UI that works seamlessly on all devices and screen sizes.
            </p>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
            Built With Modern Technology
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-2">M</div>
              <h4 className="font-bold text-gray-900">MongoDB</h4>
              <p className="text-sm text-gray-600">Database</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-2">E</div>
              <h4 className="font-bold text-gray-900">Express</h4>
              <p className="text-sm text-gray-600">Backend</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-2">R</div>
              <h4 className="font-bold text-gray-900">React</h4>
              <p className="text-sm text-gray-600">Frontend</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-2">N</div>
              <h4 className="font-bold text-gray-900">Node.js</h4>
              <p className="text-sm text-gray-600">Runtime</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
