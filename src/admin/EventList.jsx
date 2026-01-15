import React from 'react'
import { useState, useEffect } from "react";
import { Button, Label, TextInput, Textarea, Modal } from "flowbite-react";

import { Link } from "react-router-dom";
import { addEventAPI, deleteEventAPI, getEventAPI } from '../services/allAPI';
import Edit from './components/Edit';

function EventList() {
  const [events, setEvents] = useState([]);
  const [eventId,setEventId]=useState('')
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    CreatedBy: "",
  });


console.log(events);


  const getAllEvents = async () => {
    try {
      const response = await getEventAPI();
      setEvents(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
       const response= await deleteEventAPI(id);
       console.log(response);
       
        getAllEvents();
        alert("Event deleted successfully!");
      } catch (err) {
        console.log(err);
        alert("Failed to delete event");
      }
    }
  };

  const addEventData = async () => {
    if (!eventData.title || !eventData.date || !eventData.startTime || !eventData.endTime || !eventData.CreatedBy) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await addEventAPI(eventData);
      alert("Event Created Successfully!");
      setShowCreateModal(false);
      setEventData({ title: "", description: "", date: "", startTime: "", endTime: "", CreatedBy: "" });
      getAllEvents();
    } catch (err) {
      console.log(err);
      alert("Something went wrong. Please try again.");
    }
  };
    useEffect(() => {
    getAllEvents();
  }, []);
  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-100 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
     
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-slate-900 via-emerald-900 to-teal-900 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent mb-4">
              Admin Events
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Manage all campus events and schedules
            </p>
          </div>
          <Button
            onClick={() => setShowCreateModal(true)}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-lg rounded-2xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300"
          >
          
            Create New Event
          </Button>
        </div>

      
       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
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

              <div className="flex gap-2">
          <Edit events={event} eventId={event._id} />
                <Button
                  size="sm"
                  color="failure"
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-xl"
                  onClick={() => handleDelete(event._id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

    
     
    </div>
     <Modal show={showCreateModal} onClose={() => setShowCreateModal(false)} size="4xl">
      
        
          <div className="space-y-6 p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Label className="text-slate-900 font-semibold mb-2 block">Event Title *</Label>
                <TextInput
                  value={eventData.title}
                  onChange={(e) => setEventData({ ...eventData, title: e.target.value })}
                  placeholder="Event title"
                  className="text-lg"
                />
              </div>
              <div>
                <Label className="text-slate-900 font-semibold mb-2 block">Created By *</Label>
                <TextInput
                  value={eventData.CreatedBy}
                  onChange={(e) => setEventData({ ...eventData, CreatedBy: e.target.value })}
                  placeholder="name"
                  className="text-lg"
                />
              </div>
            </div>
            <div>
              <Label className="text-slate-900 font-semibold mb-2 block">Description</Label>
              <Textarea
                value={eventData.description}
                onChange={(e) => setEventData({ ...eventData, description: e.target.value })}
                rows={4}
                placeholder="Event description"
                className="text-lg"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <Label className="text-slate-900 font-semibold mb-2 block">Date *</Label>
                <TextInput
                  type="date"
                  value={eventData.date}
                  onChange={(e) => setEventData({ ...eventData, date: e.target.value })}
                  className="text-lg"
                />
              </div>
              <div>
                <Label className="text-slate-900 font-semibold mb-2 block">Start Time *</Label>
                <TextInput
                  type="time"
                  value={eventData.startTime}
                  onChange={(e) => setEventData({ ...eventData, startTime: e.target.value })}
                  className="text-lg"
                />
              </div>
              <div>
                <Label className="text-slate-900 font-semibold mb-2 block">End Time *</Label>
                <TextInput
                  type="time"
                  value={eventData.endTime}
                  onChange={(e) => setEventData({ ...eventData, endTime: e.target.value })}
                  className="text-lg"
                />
              </div>
            </div>
          </div>
        
      
          <Button color="gray" onClick={() => setShowCreateModal(false)}>
            Cancel
          </Button>
          <Button onClick={addEventData}>Create Event</Button>
      
      </Modal>
    </>
       
  )
}

export default EventList
