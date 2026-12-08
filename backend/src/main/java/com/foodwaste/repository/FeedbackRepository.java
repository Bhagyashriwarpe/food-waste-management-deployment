package com.foodwaste.repository;

import com.foodwaste.entity.Donation;
import com.foodwaste.entity.Feedback;
import com.foodwaste.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FeedbackRepository
        extends JpaRepository<Feedback, Integer> {

    // Get feedback for a donation
    List<Feedback> findByDonation(Donation donation);

    // Get feedback given by an NGO
    List<Feedback> findByNgo(User ngo);

    // Get feedback received by a donor
    // Feedback -> Donation -> Donor
    List<Feedback> findByDonation_Donor(User donor);

    // Delete all feedback given by an NGO
    void deleteByNgo(User ngo);

    // Delete all feedback related to a donation
    void deleteByDonation(Donation donation);
}