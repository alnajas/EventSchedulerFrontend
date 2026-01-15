import React from "react";
import { Button, Label, Modal, TextInput,Textarea } from "flowbite-react";
import { useState } from "react";
import { useEffect } from "react";
import { updateEventAPI } from "../../services/allAPI";

function Edit({events,eventId}) {
    console.log(events);
    const id=eventId
     const [event, setEvent] = useState(events);
       const updateEvent = async () => {
    try {
      const response = await updateEventAPI(id,event) ;
      console.log("Updated event:", response.data);
setEvent(response.data)
     
   

      setShowCreateModal(false)
    } catch (err) {
      console.log(err);
    }
  };
useEffect(() => {
  if (events) {
    setEvent(events);
  }
}, [events]);
      const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div>
  
         <Button
                       size="sm"
                       className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl"
                      onClick={() => setShowCreateModal(true)}
                     >
                       Edit
                     </Button>

 
     <Modal show={showCreateModal} onClose={() => setShowCreateModal(false)} size="4xl">
          
            
              <div className="space-y-6 p-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    
                    <Label className="text-slate-900 font-semibold mb-2 block">Event Title *</Label>
                    <TextInput
                     value={event.title}
                      onChange={(e) => setEvent({ ...event,title: e.target.value })}
                      placeholder="Event title"
                      className="text-lg"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-900 font-semibold mb-2 block">Created By *</Label>
                    <TextInput
                    value={event.CreatedBy}
                      onChange={(e) => setEvent({ ...event, CreatedBy: e.target.value })}
                      placeholder="name"
                      className="text-lg"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-slate-900 font-semibold mb-2 block">Description</Label>
                  <Textarea
                   value={event.description}
                    onChange={(e) => setEvent({ ...event, description: e.target.value })}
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
                    value={event.date}
                      onChange={(e) => setEvent({ ...event, date: e.target.value })}
                      className="text-lg"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-900 font-semibold mb-2 block">Start Time *</Label>
                    <TextInput
                      type="time"
                   value={event.startTime}
                      onChange={(e) => setEvent({ ...event, startTime: e.target.value })}
                      className="text-lg"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-900 font-semibold mb-2 block">End Time *</Label>
                    <TextInput
                      type="time"
                      value={event.endTime}
                        onChange={(e) => setEvent({ ...event, endTime: e.target.value })}
                      className="text-lg"
                    />
                  </div>
                </div>
              </div>
            
          
              <Button color="gray" onClick={() => setShowCreateModal(false)}>
                Cancel
              </Button>
              <Button onClick={updateEvent} >Update</Button>
          
          </Modal>
    </div>
  );
}

export default Edit;
