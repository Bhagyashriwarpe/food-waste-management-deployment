package com.foodwaste.service;


import com.foodwaste.entity.Donation;
import com.foodwaste.entity.User;
import com.foodwaste.enums.DonationStatus;
import com.foodwaste.repository.DonationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import java.util.List;



@Service
public class DonationService {



    @Autowired
    private DonationRepository donationRepository;





    public Donation addDonation(Donation donation) {


        if(donation.getStatus()==null){

            donation.setStatus(DonationStatus.AVAILABLE);

        }


        return donationRepository.save(donation);

    }







    // Get All Donations
    public List<Donation> getAllDonations() {

        return donationRepository.findAll();

    }







    // Get Available Donations
    public List<Donation> getAvailableDonations() {

        return donationRepository.findByStatus(
                DonationStatus.AVAILABLE
        );

    }

    // Delete Donation

    public void deleteDonation(Integer id){

        Donation donation =
                donationRepository.findById(id)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Donation not found"
                                )
                        );

        donationRepository.delete(donation);
    }





    // Get Accepted Donations
    public List<Donation> getAcceptedDonations() {

        return donationRepository.findByStatus(
                DonationStatus.ACCEPTED
        );

    }







    // Get Donations By Donor
    public List<Donation> getDonationsByDonor(User donor) {

        return donationRepository.findByDonor(donor);

    }







    // Update Donation
    public Donation updateDonation(
            Integer id,
            Donation updatedDonation) {


        Donation donation =
                donationRepository.findById(id)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Donation not found"
                                )
                        );



        donation.setFoodName(
                updatedDonation.getFoodName()
        );


        donation.setQuantity(
                updatedDonation.getQuantity()
        );


        donation.setExpiryTime(
                updatedDonation.getExpiryTime()
        );


        donation.setPickupAddress(
                updatedDonation.getPickupAddress()
        );


        donation.setStatus(
                updatedDonation.getStatus()
        );



        return donationRepository.save(donation);

    }







    // Accept Donation

    public Donation acceptDonation(Integer id) {


        Donation donation =
                donationRepository.findById(id)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Donation not found"
                                )
                        );


        donation.setStatus(
                DonationStatus.ACCEPTED
        );


        return donationRepository.save(donation);

    }







    // Mark Food Picked Up

    public Donation markPickedUp(Integer id) {


        Donation donation =
                donationRepository.findById(id)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Donation not found"
                                )
                        );



        donation.setStatus(
                DonationStatus.PICKED_UP
        );


        return donationRepository.save(donation);

    }







    // Complete Donation

    public Donation completeDonation(Integer id) {


        Donation donation =
                donationRepository.findById(id)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Donation not found"
                                )
                        );



        donation.setStatus(
                DonationStatus.COMPLETED
        );


        return donationRepository.save(donation);

    }


}