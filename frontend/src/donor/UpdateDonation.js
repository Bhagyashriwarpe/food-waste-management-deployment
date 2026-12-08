import React,{useState} from "react";
import API from "../services/api";
import "./UpdateDonation.css";


function UpdateDonation({donation,refresh,close}){


const [foodName,setFoodName]=useState(donation.foodName);

const [quantity,setQuantity]=useState(
    donation.quantity.split(" ")[0]
);


const [unit,setUnit]=useState(
    donation.quantity.split(" ")[1] || "Kg"
);


const [expiryTime,setExpiryTime]=useState(donation.expiryTime);




const update=()=>{


API.put(`/donations/update/${donation.id}`,{


foodName,

quantity:
quantity+" "+unit,

expiryTime,

pickupAddress:donation.pickupAddress,

status:donation.status


})


.then(()=>{


refresh();

close();


});


};




return(

<div className="update-form">


<h3>
Update Donation
</h3>



<label>
Food Name
</label>


<input

value={foodName}

onChange={(e)=>setFoodName(e.target.value)}

/>




<label>
Quantity
</label>


<div className="quantity-section">


<input

type="number"

value={quantity}

onChange={(e)=>setQuantity(e.target.value)}

/>



<select

value={unit}

onChange={(e)=>setUnit(e.target.value)}

>


<option>
Kg
</option>


<option>
Litre
</option>


<option>
Packet
</option>


<option>
Plate
</option>


</select>


</div>




<label>
Expiry Time
</label>


<input

value={expiryTime}

onChange={(e)=>setExpiryTime(e.target.value)}

/>





<div className="form-buttons">


<button

className="save-button"

onClick={update}

>

Save

</button>



<button

className="cancel-button"

onClick={close}

>

Cancel

</button>



</div>



</div>


);


}


export default UpdateDonation;