package com.foodwaste.repository;

import com.foodwaste.entity.Donation;
import com.foodwaste.entity.DonationRequest;
import com.foodwaste.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface DonationRequestRepository
        extends JpaRepository<DonationRequest, Integer> {

    // =========================================================
    // GET REQUESTS BY STATUS
    // =========================================================

    List<DonationRequest> findByStatus(String status);


    // =========================================================
    // GET REQUESTS BY NGO
    // =========================================================

    List<DonationRequest> findByNgo(User ngo);


    // =========================================================
    // GET REQUESTS BY DONATION
    // =========================================================

    List<DonationRequest> findByDonation(Donation donation);


    // =========================================================
    // GET REQUEST BY DONATION + NGO
    //
    // Used when NGO gives feedback.
    // This makes sure we check the correct NGO request.
    // =========================================================

    DonationRequest findByDonationAndNgo(
            Donation donation,
            User ngo
    );


    // =========================================================
    // CHECK DUPLICATE REQUEST
    // =========================================================

    boolean existsByDonationAndNgo(
            Donation donation,
            User ngo
    );


    // =========================================================
    // DELETE NGO REQUESTS
    // =========================================================

    @Transactional
    void deleteByNgo(User ngo);


    // =========================================================
    // DELETE DONATION REQUESTS
    // =========================================================

    @Transactional
    void deleteByDonation(Donation donation);

}