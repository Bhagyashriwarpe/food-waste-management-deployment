package com.foodwaste.service;

import com.foodwaste.entity.Donation;
import com.foodwaste.entity.DonationRequest;
import com.foodwaste.entity.Feedback;
import com.foodwaste.entity.User;

import com.foodwaste.repository.DonationRepository;
import com.foodwaste.repository.DonationRequestRepository;
import com.foodwaste.repository.FeedbackRepository;
import com.foodwaste.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeedbackService {

    @Autowired
    private FeedbackRepository feedbackRepository;

    @Autowired
    private DonationRepository donationRepository;

    @Autowired
    private DonationRequestRepository requestRepository;

    @Autowired
    private UserRepository userRepository;


    // =========================================================
    // ADD FEEDBACK
    // NGO gives feedback after COMPLETING the request
    // =========================================================

    public Feedback addFeedback(Feedback feedback) {

        // -----------------------------------------------------
        // CHECK DONATION
        // -----------------------------------------------------

        if (feedback.getDonation() == null ||
                feedback.getDonation().getId() == null) {

            throw new RuntimeException(
                    "Donation is required"
            );
        }

        Donation donation =
                donationRepository.findById(
                                feedback.getDonation().getId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Donation not found"
                                )
                        );


        // -----------------------------------------------------
        // CHECK NGO
        // -----------------------------------------------------

        if (feedback.getNgo() == null ||
                feedback.getNgo().getId() == null) {

            throw new RuntimeException(
                    "NGO is required"
            );
        }

        User ngo =
                userRepository.findById(
                                feedback.getNgo().getId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "NGO not found"
                                )
                        );


        // -----------------------------------------------------
        // CHECK REQUEST STATUS
        //
        // We check the DonationRequest status,
        // NOT DonationStatus.
        // -----------------------------------------------------

        List<DonationRequest> requests =
                requestRepository.findByDonation(donation);

        boolean completedRequest = false;

        for (DonationRequest request : requests) {

            if (request.getNgo() != null &&
                    request.getNgo().getId().equals(ngo.getId()) &&
                    "COMPLETED".equals(request.getStatus())) {

                completedRequest = true;
                break;
            }
        }


        if (!completedRequest) {

            throw new RuntimeException(
                    "Feedback allowed only after completed donation"
            );
        }


        // -----------------------------------------------------
        // SET ACTUAL OBJECTS
        // -----------------------------------------------------

        feedback.setDonation(donation);
        feedback.setNgo(ngo);


        // -----------------------------------------------------
        // VALIDATE RATING
        // -----------------------------------------------------

        if (feedback.getRating() == null ||
                feedback.getRating() < 1 ||
                feedback.getRating() > 5) {

            throw new RuntimeException(
                    "Rating must be between 1 and 5"
            );
        }


        // -----------------------------------------------------
        // SAVE FEEDBACK
        // -----------------------------------------------------

        return feedbackRepository.save(feedback);
    }


    // =========================================================
    // GET FEEDBACK BY DONATION
    // =========================================================

    public List<Feedback> getByDonation(
            Integer donationId) {

        Donation donation =
                donationRepository.findById(
                                donationId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Donation not found"
                                )
                        );

        return feedbackRepository.findByDonation(
                donation
        );
    }


    // =========================================================
    // GET FEEDBACK GIVEN BY NGO
    // =========================================================

    public List<Feedback> getByNgo(
            Integer ngoId) {

        User ngo =
                userRepository.findById(
                                ngoId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "NGO not found"
                                )
                        );

        return feedbackRepository.findByNgo(
                ngo
        );
    }


    // =========================================================
    // GET FEEDBACK RECEIVED BY DONOR
    // =========================================================

    public List<Feedback> getByDonor(
            Integer donorId) {

        User donor =
                userRepository.findById(
                                donorId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Donor not found"
                                )
                        );

        return feedbackRepository.findByDonation_Donor(
                donor
        );
    }
}