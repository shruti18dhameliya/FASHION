import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Users = ({ token }) => {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {

    try {

      const response = await axios.get(
        backendUrl + "/api/user/list",
        {
          headers: { token }
        }
      );

      if (response.data.success) {
        setUsers(response.data.users);
      }

    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteUser = async (id) => {

    try {

      const response = await axios.post(
        backendUrl + "/api/user/delete",
        { id },
        {
          headers: { token }
        }
      );

      if (response.data.success) {

        toast.success(response.data.message);

        fetchUsers();

      }

    } catch (error) {

      toast.error(error.message);

    }

  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (

    <>
      <p className="text-lg font-semibold mb-4">
        Registered Users
      </p>

      <div className="flex flex-col gap-2">

        <div className="hidden md:grid grid-cols-[2fr_3fr_2fr_1fr] border bg-gray-100 px-4 py-2 font-semibold">

          <p>Name</p>
          <p>Email</p>
          <p>Joined Date</p>
          <p className="text-center">Delete</p>

        </div>

        {
          users.map((item) => (

            <div
              key={item._id}
              className="grid grid-cols-1 md:grid-cols-[2fr_3fr_2fr_1fr] border px-4 py-3 gap-4 items-center"
            >

              <p>{item.name}</p>

              <p>{item.email}</p>

              <p>
                {new Date(item.createdAt).toLocaleDateString("en-IN")}
              </p>

              <p
                onClick={() => deleteUser(item._id)}
                className="text-center text-red-500 cursor-pointer text-lg"
              >
                ✖
              </p>

            </div>

          ))
        }

      </div>

    </>

  );

};

export default Users;