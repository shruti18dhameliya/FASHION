import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const EditProduct = ({ token }) => {

const { id } = useParams();
const navigate = useNavigate();

const [image1,setImage1] = useState(false)
const [image2,setImage2] = useState(false)
const [image3,setImage3] = useState(false)
const [image4,setImage4] = useState(false)

const [name,setName]=useState("")
const [description,setDescription]=useState("")
const [price,setPrice]=useState("")
const [category,setCategory]=useState("")
const [subCategory,setSubCategory]=useState("")
const [sizes,setSizes]=useState([])
const [bestseller,setBestseller]=useState(false)

const fetchProduct = async ()=>{

try{

const response = await axios.post(
backendUrl+"/api/product/single",
{
productId:id
}
)

if(response.data.success){

const p = response.data.product;

setName(p.name)
setDescription(p.description)
setPrice(p.price)
setCategory(p.category)
setSubCategory(p.subCategory)
setSizes(p.sizes)
setBestseller(p.bestseller)

setImage1(p.image[0] || false)
setImage2(p.image[1] || false)
setImage3(p.image[2] || false)
setImage4(p.image[3] || false)

}

}catch(error){

console.log(error)

}

}

useEffect(()=>{
fetchProduct()
},[])

const onSubmitHandler = async(e)=>{

e.preventDefault();

try{

const formData=new FormData();

formData.append("id",id);
formData.append("name",name);
formData.append("description",description);
formData.append("price",price);
formData.append("category",category);
formData.append("subCategory",subCategory);
formData.append("sizes",JSON.stringify(sizes));
formData.append("bestseller",bestseller);

if(image1 instanceof File)
formData.append("image1",image1)

if(image2 instanceof File)
formData.append("image2",image2)

if(image3 instanceof File)
formData.append("image3",image3)

if(image4 instanceof File)
formData.append("image4",image4)

const response = await axios.post(
backendUrl+"/api/product/update",
formData,
{
headers:{token}
}
)

if(response.data.success){

toast.success(response.data.message)

navigate("/list")

}else{

toast.error(response.data.message)

}

}catch(error){

toast.error(error.message)

}

}

return (
<form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-3">

<div>
<p className="mb-2">Upload Image</p>

<div className="flex gap-2">

<label htmlFor="image1">
<img
className="w-20"
src={
!image1
? assets.upload_area
: image1 instanceof File
? URL.createObjectURL(image1)
: image1
}
alt=""
/>
<input
hidden
type="file"
id="image1"
onChange={(e)=>setImage1(e.target.files[0])}
/>
</label>

<label htmlFor="image2">
<img
className="w-20"
src={
!image2
? assets.upload_area
: image2 instanceof File
? URL.createObjectURL(image2)
: image2
}
alt=""
/>
<input
hidden
type="file"
id="image2"
onChange={(e)=>setImage2(e.target.files[0])}
/>
</label>

<label htmlFor="image3">
<img
className="w-20"
src={
!image3
? assets.upload_area
: image3 instanceof File
? URL.createObjectURL(image3)
: image3
}
alt=""
/>
<input
hidden
type="file"
id="image3"
onChange={(e)=>setImage3(e.target.files[0])}
/>
</label>

<label htmlFor="image4">
<img
className="w-20"
src={
!image4
? assets.upload_area
: image4 instanceof File
? URL.createObjectURL(image4)
: image4
}
alt=""
/>
<input
hidden
type="file"
id="image4"
onChange={(e)=>setImage4(e.target.files[0])}
/>
</label>

</div>
</div>

<div className="w-full">
<p className="mb-2">Product Name</p>
<input
className="w-full max-w-[500px] px-3 py-2 border"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>
</div>

<div className="w-full">
<p className="mb-2">Description</p>

<textarea
className="w-full max-w-[500px] px-3 py-2 border"
value={description}
onChange={(e)=>setDescription(e.target.value)}
required
/>

</div>

<div className="flex flex-col sm:flex-row gap-4">

<div>

<p>Category</p>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
className="px-3 py-2 border"
>

<option value="Men">Men</option>
<option value="Women">Women</option>
<option value="Kids">Kids</option>

</select>

</div>

<div>

<p>Sub Category</p>

<select
value={subCategory}
onChange={(e)=>setSubCategory(e.target.value)}
className="px-3 py-2 border"
>

<option value="Topwear">Topwear</option>
<option value="Bottomwear">Bottomwear</option>
<option value="Winterwear">Winterwear</option>

</select>

</div>

<div>

<p>Price</p>

<input
type="number"
className="border px-3 py-2"
value={price}
onChange={(e)=>setPrice(e.target.value)}
/>

</div>

</div>

<div>

<p className="mb-2">Sizes</p>

<div className="flex gap-3">

{["S","M","L","XL","XXL"].map((item)=>(

<div
key={item}
onClick={()=>{

setSizes(prev=>

prev.includes(item)
? prev.filter(x=>x!==item)
: [...prev,item]

)

}}
>

<p
className={`px-3 py-1 cursor-pointer ${
sizes.includes(item)
? "bg-pink-100"
: "bg-slate-200"
}`}
>

{item}

</p>

</div>

))}

</div>

</div>

<div className="flex gap-2">

<input
type="checkbox"
checked={bestseller}
onChange={()=>setBestseller(!bestseller)}
id="best"
/>

<label htmlFor="best">
Add to Bestseller
</label>

</div>

<button
className="bg-black text-white px-8 py-3 mt-4"
type="submit"
>

Update Product

</button>

</form>
);

};

export default EditProduct;
