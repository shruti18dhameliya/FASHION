import React, { useState, useContext } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'
import { ShopContext } from '../context/ShopContext'


const Contact = () => {

const { backendUrl } = useContext(ShopContext);

const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  message: "",
});

const onChangeHandler = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const onSubmitHandler = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      backendUrl + "/api/contact/add",
      formData
    );

    if (response.data.success) {
      toast.success("Message Sent Successfully");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } else {
      toast.error(response.data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};


  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
          <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 '>
          <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
          <div className='flex flex-col justify-center items-start gap-6'>
              <p className='font-semibold text-xl text-gray-600'>Our Store</p>
              <p className='text-gray-500'>54709 Willms Station <br /> Suite 350, Washington, USA</p>
              <p className='text-gray-500'>Tel: (415) 555-0132 <br /> Email: EtrendFashion@forever.com</p>
              <p className='font-semibold text-xl text-gray-600'>Careers at EtrendFashion</p>
              <p className='text-gray-500'>Learn more about our teams and job openings.</p>
              <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
          </div>
      </div>

{/* ============================ contact us ========================== */}

<div className="max-w-6xl mx-auto my-20 border rounded-lg p-8 shadow-sm bg-gradient-to-b from-[#FFF9F2] via-[#F3E2D0] to-[#D9B38C]">

  <div className="grid md:grid-cols-2 gap-10">

    {/* Left */}

    <form onSubmit={onSubmitHandler}>

      <h2 className="text-2xl font-semibold mb-6">
        Write Us
      </h2>

      <div className="mb-4">
        <label className="block mb-2 font-medium">
          Name
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={onChangeHandler}
          placeholder="Enter your name"
          className="w-full border px-4 py-2 rounded outline-none focus:border-pink-500"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-medium">
          Email
        </label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={onChangeHandler}
          placeholder="Enter your email"
          className="w-full border px-4 py-2 rounded outline-none focus:border-pink-500"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-medium">
          Phone
        </label>

        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={onChangeHandler}
          placeholder="Enter phone number"
          className="w-full border px-4 py-2 rounded outline-none focus:border-pink-500"
          required
        />
      </div>

      <div className="mb-5">
        <label className="block mb-2 font-medium">
          Message
        </label>

        <textarea
          rows="5"
          name="message"
          value={formData.message}
          onChange={onChangeHandler}
          placeholder="Write your message..."
          className="w-full border px-4 py-2 rounded outline-none resize-none focus:border-pink-500"
          required
        ></textarea>
      </div>

      <button
        type="submit"
        className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded transition"
      >
        SUBMIT
      </button>

    </form>

    {/* Right */}

    <div>

      <h2 className="text-2xl font-semibold mb-6">
        Etrend Store
      </h2>

      <div className="space-y-4 text-gray-600">

        <div>
          <p className="font-semibold text-black">
            Address
          </p>

          <p>
            54709 Willms Station
            <br />
            Suite 350, Washington, USA
          </p>
        </div>

        <div>
          <p className="font-semibold text-black">
            Phone
          </p>

          <p>
            (415) 555-0132
          </p>
        </div>

        <div>
          <p className="font-semibold text-black">
            Email
          </p>

          <p>
            EtrendFashion@forever.com
          </p>
        </div>

        <div>
          <p>
            We'd love to hear from you. Send us your
            feedback, questions, or suggestions and our
            team will get back to you as soon as possible.
          </p>
        </div>

      </div>

    </div>

  </div>

</div>


      <NewsletterBox/>
    </div>
  )
}

export default Contact
