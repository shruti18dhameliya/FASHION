import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const ContactList = ({ token }) => {

  const [contacts, setContacts] = useState([])

  const fetchContacts = async () => {
    try {

      const response = await axios.get(
        backendUrl + "/api/contact/list",
        { headers: { token } }
      )

      if (response.data.success) {
        setContacts(response.data.contacts)
      } else {
        toast.error(response.data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  return (
    <>
      <p className="mb-4 text-lg font-semibold">
        Contact Messages
      </p>

      <div className="flex flex-col gap-2">

        <div className="hidden md:grid md:grid-cols-[1fr_2fr_1.5fr_3fr_2fr] bg-gray-100 border px-4 py-2 text-sm font-semibold">
          <p>Name</p>
          <p>Email</p>
          <p>Phone</p>
          <p>Message</p>
          <p>Date & Time</p>
        </div>

        {
          contacts.map((item,index)=>(
            <div
              key={index}
               className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1.5fr_3fr_2fr] border px-4 py-3 text-sm"
            >
              <p>{item.name}</p>
              <p>{item.email}</p>
              <p>{item.phone}</p>
              <p>{item.message}</p>
              <p>
                {new Date(item.createdAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                })}
                </p>
            </div>
          ))
        }

      </div>
    </>
  )
}

export default ContactList