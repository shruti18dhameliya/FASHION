import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

const Profile = () => {

  const { backendUrl, token } = useContext(ShopContext);

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    state: "",
    pincode: "",
    image: "",
  });

  const onChangeHandler = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

// image profile
  
const imageHandler = (e)=>{

    const file = e.target.files[0];

    if(file){

        setData({
            ...data,
            image:file
        })

    }

}

  const getProfile = async () => {

    try {

      const response = await axios.post(
        backendUrl + "/api/profile/get",
        {},
        {
          headers: { token },
        }
      );

      if (response.data.success) {

        setData({
          name: response.data.user.name || "",
          email: response.data.user.email || "",
          phone: response.data.user.phone || "",
          address: response.data.user.address || "",
          state: response.data.user.state || "",
          pincode: response.data.user.pincode || "",
          image: response.data.user.image || "",
        });

      } else {

        toast.error(response.data.message);

      }

    } catch (error) {

      console.log(error);
      toast.error(error.message);

    }

  };

 const onSubmitHandler = async (e) => {

    e.preventDefault();

    try {

        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("phone", data.phone);
        formData.append("address", data.address);
        formData.append("state", data.state);
        formData.append("pincode", data.pincode);

        if(data.image instanceof File){
            formData.append("image", data.image);
        }

        const response = await axios.post(
            backendUrl + "/api/profile/update",
            formData,
            {
                headers:{
                    token
                }
            }
        );

        if(response.data.success){

            toast.success(response.data.message);

            getProfile();

        }else{
            toast.error(response.data.message);
        }

    } catch (error) {

        console.log(error);
        toast.error(error.message);

    }

}

  useEffect(() => {

    if (token) {
      getProfile();
    }

  }, [token]);

  return (

    <div className="border-t min-h-screen py-10 ">

      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8 bg-gradient-to-r from-[#F5EBDD] via-[#F8F1E7] to-[#EDE3F2]">

        <h2 className="text-3xl font-bold text-center mb-10">
          My Profile
        </h2>

        <form
          onSubmit={onSubmitHandler}
          className="grid md:grid-cols-3 gap-10"
        >

          <div className="flex flex-col items-center">

                <img
                src={
                data.image
                ? data.image instanceof File
                ? URL.createObjectURL(data.image)
                : data.image
                : assets.my_profile
                }
                className="w-44 h-44 rounded-full object-cover border"
                />

            <input
                type="file"
                className="mt-5"
                accept="image/*"
               onChange={imageHandler}
            />

          </div>

          <div className="md:col-span-2 space-y-5">

            <div>

              <label className="font-medium">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={data.name}
                onChange={onChangeHandler}
                className="w-full border rounded-lg px-4 py-3 mt-2 outline-none focus:border-pink-500"
              />

            </div>

            <div>

              <label className="font-medium">
                Email
              </label>

             <input
                type="email"
                name="email"
                value={data.email}
                onChange={onChangeHandler}
                className="w-full border rounded-lg px-4 py-3 mt-2 outline-none focus:border-pink-500"
                />

            </div>

            <div>

              <label className="font-medium">
                Mobile Number
              </label>

              <input
                type="text"
                name="phone"
                value={data.phone}
                onChange={onChangeHandler}
                className="w-full border rounded-lg px-4 py-3 mt-2 outline-none focus:border-pink-500"
              />

            </div>

            <div>

              <label className="font-medium">
                Address
              </label>

              <textarea
                rows="3"
                name="address"
                value={data.address}
                onChange={onChangeHandler}
                className="w-full border rounded-lg px-4 py-3 mt-2 outline-none resize-none focus:border-pink-500"
              />

            </div>

            <div className="grid grid-cols-2 gap-5">

              <div>

                <label className="font-medium">
                  State
                </label>

                <input
                  type="text"
                  name="state"
                  value={data.state}
                  onChange={onChangeHandler}
                  className="w-full border rounded-lg px-4 py-3 mt-2 outline-none focus:border-pink-500"
                />

              </div>

              <div>

                <label className="font-medium">
                  Pincode
                </label>

                <input
                  type="text"
                  name="pincode"
                  value={data.pincode}
                  onChange={onChangeHandler}
                  className="w-full border rounded-lg px-4 py-3 mt-2 outline-none focus:border-pink-500"
                />

              </div>

            </div>

            <button
              type="submit"
              className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>

  );

};

export default Profile;