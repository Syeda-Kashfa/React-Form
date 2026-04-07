import React from 'react'
import { useState } from 'react'

const Form = () => {

  let [data,setData]=useState({
    name:"",
    fatherName:"",
    email:"",
    country:"",
    city:"",
    picture:null
  })
 

  const handleChange=(e)=>{
    const {name,value,files}=e.target
    if (name==="picture"){
      setData({...data,picture:files[0]})
      
    }
    else{
      setData({...data,[name]:value})
    }
    

  }
   let [dataSubmit,setDataSubmit]=useState(null);
  const handleSubmit=(e)=>{
    e.preventDefault()
    setDataSubmit(data)

  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-purple-100 gap-6">
      
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-4 text-center text-purple-700">Form</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={data.name}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded border-w"
        />

        <input
          type="text"
          name="fatherName"
          placeholder="Father Name"
          value={data.fatherName}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={data.email}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />
         <input
          type="text"
          name="country"
          placeholder="Enter Your Country"
          value={data.country}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />
          <input
          type="text"
          name="city"
          placeholder="Enter Your City"
          value={data.city}
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />

        <div className="w-full mb-4">
  <label className="block mb-1 font-medium ">Picture</label>

  
  <input
    type="file"
    id="pictureUpload"
    className="hidden"
    onChange={(e) =>
      setData({ ...data, picture: e.target.files[0] })
    }
  />

 
  <label
    htmlFor="pictureUpload"
    className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-blue-500"
  >
    <span className="text-gray-500">
      {data.picture ? data.picture.name : "Upload"}
    </span>
  </label>
</div>

        <button className="w-full  bg-purple-700 text-white py-2 rounded">
          Submit
        </button>
      </form>

     
      {dataSubmit && (
        <div className="bg-white  p-6 rounded-3xl shadow-md w-full max-w-md">
          <h2 className="text-lg font-bold mb-2 text-purple-800">Submitted Data</h2>

          <p className="text-lg font-bold mb-2 text-purple-800" ><strong>Name:</strong > {dataSubmit.name}</p>
          <p className="text-lg font-bold mb-2 text-purple-800"><strong>Father Name:</strong> {dataSubmit.fatherName}</p>
          <p className="text-lg font-bold mb-2 text-purple-800"><strong>Email:</strong> {dataSubmit.email}</p>
           <p className="text-lg font-bold mb-2 text-purple-800"><strong>Country:</strong> {dataSubmit.country}</p>
            <p className="text-lg font-bold mb-2 text-purple-800"><strong>City:</strong> {dataSubmit.city}</p>

          {dataSubmit.picture && (
  <div className="w-full mt-4">
    <label className="block mb-1 font-medium">Picture</label>

    <div className="w-32 h-32 border-2 border-gray-300 rounded-lg overflow-hidden flex items-center justify-center  text-purple-800">
      <img
        src={URL.createObjectURL(dataSubmit.picture)}
        alt="preview"
        className="w-full h-full object-cover "
      />
    </div>
  </div>
)}
        </div>
      )}
    </div>
  )
}

export default Form
