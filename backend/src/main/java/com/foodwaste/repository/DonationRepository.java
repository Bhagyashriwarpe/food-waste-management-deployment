package com.foodwaste.repository;


import com.foodwaste.entity.Donation;
import com.foodwaste.entity.User;
import com.foodwaste.enums.DonationStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;



public interface DonationRepository
        extends JpaRepository<Donation, Integer> {



    // Get donations by donor
    List<Donation> findByDonor(User donor);



    // Get donations by status
    List<Donation> findByStatus(DonationStatus status);



}