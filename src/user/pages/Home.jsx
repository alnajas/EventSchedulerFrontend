import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { getEventAPI } from '../../services/allAPI';
import { Button } from 'flowbite-react';

function HomePage() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');

  const getAllEvents = async () => {
    try {
      const response = await getEventAPI();
      setEvents(response.data);
      setFilteredEvents(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllEvents();
  }, []);

  useEffect(() => {
    if (!selectedDate) {
      setFilteredEvents(events);
    } else {
      const filtered = events.filter(event => {
        const eventDate = new Date(event.date).toLocaleDateString('en-CA'); 
        return eventDate === selectedDate;
      });
      setFilteredEvents(filtered);
    }
  }, [selectedDate, events]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      <section className="py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-slate-900 via-emerald-900 to-teal-900 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent mb-6 leading-tight">
            Schedule Events
<span className="block text-3xl md:text-4xl lg:text-5xl font-light text-slate-500 dark:text-slate-400">Effortlessly</span>
          </h1>
<p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed">
Plan meetings, workshops, and events with real-time collaboration. 

          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <Link to={'/login'}>
<button className="px-8 py-4 bg-gradient-to-r from-slate-900 via-emerald-900 to-teal-900 dark:from-emerald-400 dark:to-teal-400 text-white font-semibold text-lg rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3">
                Get Started
</button>
            </Link>
          </div>
   </div>
      </section>

      <section className="py-24 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Filter events by date to view all scheduled events per day
            </p>
            
            <div className="max-w-md mx-auto mb-12">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                 type="date"
                  className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 text-slate-900 dark:text-white text-sm rounded-2xl focus:ring-blue-500 focus:border-blue-500 block w-full pl-12 p-3 shadow-lg"
                  placeholder="Select date to filter events"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
              
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <div key={event._id} className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4 p-3 bg-emerald-50/50 dark:bg-emerald-900/30 rounded-xl">
                 <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-emerald-900 dark:text-emerald-300">
                        {new Date(event.date).toLocaleDateString('en-IN')}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {event.startTime} - {event.endTime}
                      </p>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {event.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm mb-6">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {event.CreatedBy}
                    </span>
               </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <svg className="w-24 h-24 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No events found</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {selectedDate ? `No events scheduled for ${new Date(selectedDate).toLocaleDateString('en-IN')}` : 'No events available. Create your first event!'}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
