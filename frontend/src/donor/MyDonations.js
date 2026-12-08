import React, {useEffect, useState} from "react";
import API from "../services/api";


function MyDonations(){

    const [donations,setDonations] = useState([]);


    useEffect(()=>{

        const user = JSON.parse(localStorage.getItem("user"));

        API.get(`/donations/donor/${user.id}`)
        .then(response=>{

            setDonations(response.data);

        })
        .catch(error=>{

            console.log(error);

        });


    },[]);



    return(

        <div>

            <h1>My Donations</h1>


            {
                donations.length === 0 ?

                <p>No donations found</p>

                :

                donations.map((donation)=>(

                    <div key={donation.id}>

                        <h3>{donation.foodName}</h3>

                        <p>
                            Quantity: {donation.quantity}
                        </p>

                        <p>
                            Status: {donation.status}
                        </p>

                    </div>

                ))

            }


        </div>

    );

}


export default MyDonations;