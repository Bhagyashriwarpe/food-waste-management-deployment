import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AddDonation.css";


function AddDonation(){

    const navigate = useNavigate();


    const [donation,setDonation] = useState({

        foodName:"",
        quantity:"",
        unit:"Kg",
        expiryTime:"",
        pickupAddress:""

    });



    const handleChange=(e)=>{

        setDonation({

            ...donation,
            [e.target.name]:e.target.value

        });

    };




    const handleSubmit=(e)=>{

        e.preventDefault();


        if(!donation.quantity || donation.quantity<=0){

            alert("Please enter valid quantity");

            return;

        }



        const user =
        JSON.parse(localStorage.getItem("user"));



        const donationData={


            foodName:donation.foodName,


            quantity:
            donation.quantity+" "+donation.unit,


            expiryTime:donation.expiryTime,


            pickupAddress:donation.pickupAddress,


            donor:{
                id:user.id
            }


        };




        API.post("/donations/add",donationData)


        .then(()=>{


            alert("Donation Added Successfully");


            navigate("/donor-dashboard");


        })


        .catch(error=>{


            console.log(error.response);


            alert("Error while adding donation");


        });


    };




return(


<div className="add-donation-container">


<h1>
Add Food Donation
</h1>



<form

className="donation-form"

onSubmit={handleSubmit}

>


<label>
Food Name
</label>


<input

type="text"

name="foodName"

placeholder="Enter food name"

value={donation.foodName}

onChange={handleChange}

/>



<label>
Quantity
</label>


<div className="quantity-section">


<input

type="number"

name="quantity"

placeholder="Enter quantity"

value={donation.quantity}

onChange={handleChange}

/>



<select

name="unit"

value={donation.unit}

onChange={handleChange}

>


<option value="Kg">
Kg
</option>


<option value="Litre">
Litre
</option>


<option value="Packet">
Packet
</option>


<option value="Plate">
Plate
</option>


</select>



</div>





<label>
Expiry Time
</label>


<input

type="text"

name="expiryTime"

placeholder="Example: 12 Hours"

value={donation.expiryTime}

onChange={handleChange}

/>





<label>
Pickup Address
</label>


<input

type="text"

name="pickupAddress"

placeholder="Pickup location"

value={donation.pickupAddress}

onChange={handleChange}

/>





<button type="submit">

Add Donation

</button>



</form>


</div>


);


}


export default AddDonation;