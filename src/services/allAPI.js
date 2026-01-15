import commonAPI from "./commonAPI";
import {serverURL} from './serverURL'
export const registerUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody)
}
export const loginUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody)
}
export const addEventAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/addEvent`,reqBody)
}
export const getEventAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/api/getEvents`)
}
export const deleteEventAPI=async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deleteEvent/${id}`)
}
export const updateEventAPI=async(id,reqBody)=>{
    return await commonAPI('PUT',`${serverURL}/api/updateEvent/${id}`,reqBody)
}