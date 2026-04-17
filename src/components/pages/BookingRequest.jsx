import React, { useState } from 'react';

const BookingRequest = () => {
  const [requests, setRequests] = useState([
    { id: 101, customer: "John Doe", date: "2026-04-18", service: "Plumbing", status: "Pending", amount: "₹1,200" },
    { id: 102, customer: "Jane Smith", date: "2026-04-19", service: "Cleaning", status: "Pending", amount: "₹800" },
    { id: 103, customer: "Mark Lee", date: "2026-04-20", service: "Electrical", status: "Pending", amount: "₹2,500" },
  ]);

  const handleAccept = (id) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: "Accepted" } : req
    ));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this booking request?")) {
      setRequests(requests.filter(req => req.id !== id));
    }
  };

  return (
    <div className="mt-2">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Booking Requests</h2>
      
      {requests.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow text-center text-gray-500">
          No booking requests available.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {requests.map((req) => (
            <div key={req.id} className={`bg-white rounded-xl shadow-md border-t-4 ${req.status === 'Accepted' ? 'border-green-500' : 'border-blue-500'} p-6 flex flex-col justify-between hover:shadow-xl transition-shadow relative overflow-hidden`}>
              <div className={`absolute top-0 right-0 text-xs font-bold px-3 py-1 rounded-bl-lg ${req.status === 'Accepted' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {req.status}
              </div>
              <div>
                <div className="flex justify-between items-start mb-4 mt-2">
                  <h3 className="text-lg font-bold text-gray-900">{req.customer}</h3>
                  <span className="text-sm font-semibold text-gray-500">#{req.id}</span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600"><span className="font-medium text-gray-500 w-16 inline-block">Service:</span> <span className="font-medium text-gray-800">{req.service}</span></p>
                  <p className="text-sm text-gray-600"><span className="font-medium text-gray-500 w-16 inline-block">Date:</span> <span className="font-medium text-gray-800">{req.date}</span></p>
                  <p className="text-sm text-gray-600"><span className="font-medium text-gray-500 w-16 inline-block">Amount:</span> <span className="text-green-600 font-bold text-base">{req.amount}</span></p>
                </div>
              </div>
              
              {/* Only show buttons if the request is still pending */}
              {req.status === 'Pending' ? (
                <div className="flex space-x-3 mt-6 border-t border-gray-100 pt-5">
                  <button 
                    onClick={() => handleAccept(req.id)}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-lg font-semibold transition shadow-sm text-sm"
                  >
                    Accept 
                  </button>
                  <button 
                    onClick={() => handleDelete(req.id)}
                    className="flex-1 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 py-2.5 rounded-lg font-semibold transition shadow-sm text-sm"
                  >
                    Delete
                  </button>
                </div>
              ) : (
                <div className="flex justify-center mt-6 border-t border-gray-100 pt-5">
                   <p className="text-sm font-bold text-green-600">Booking Accepted</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingRequest;
