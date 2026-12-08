package com.foodwaste.service;

import com.foodwaste.entity.Donation;
import com.foodwaste.entity.DonationRequest;
import com.foodwaste.entity.User;
import com.foodwaste.enums.DonationStatus;
import com.foodwaste.repository.DonationRepository;
import com.foodwaste.repository.DonationRequestRepository;
import com.foodwaste.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DonationRequestService {

    @Autowired
    private DonationRequestRepository requestRepository;

    @Autowired
    private DonationRepository donationRepository;

    @Autowired
    private UserRepository userRepository;


    // =========================================================
    // CREATE REQUEST
    // =========================================================

    public DonationRequest createRequest(DonationRequest request) {

        Donation donation = donationRepository.findById(
                request.getDonation().getId()
        ).orElseThrow(() ->
                new RuntimeException("Donation not found")
        );

        User ngo = userRepository.findById(
                request.getNgo().getId()
        ).orElseThrow(() ->
                new RuntimeException("NGO not found")
        );

        boolean exists =
                requestRepository.existsByDonationAndNgo(
                        donation,
                        ngo
                );

        if (exists) {
            throw new RuntimeException(
                    "You have already requested this donation."
            );
        }


        // =====================================================
        // QUANTITY VALIDATION
        // =====================================================

        String donationQty = donation.getQuantity();

        String[] parts =
                donationQty.trim().split("\\s+", 2);

        double availableQty;

        try {

            availableQty =
                    Double.parseDouble(parts[0]);

        } catch (NumberFormatException e) {

            throw new RuntimeException(
                    "Invalid donation quantity."
            );
        }


        if (request.getRequestedQuantity() == null ||
                request.getRequestedQuantity() <= 0) {

            throw new RuntimeException(
                    "Please enter a valid requested quantity."
            );
        }


        if (request.getRequestedQuantity() > availableQty) {

            throw new RuntimeException(
                    "Requested quantity exceeds available quantity."
            );
        }


        request.setDonation(donation);
        request.setNgo(ngo);
        request.setStatus("PENDING");
        request.setRequestTime(LocalDateTime.now());

        return requestRepository.save(request);
    }


    // =========================================================
    // GET ALL REQUESTS
    // =========================================================

    public List<DonationRequest> getAllRequests() {

        return requestRepository.findAll();

    }


    // =========================================================
    // GET PENDING REQUESTS
    // =========================================================

    public List<DonationRequest> getPendingRequests() {

        return requestRepository.findByStatus("PENDING");

    }


    // =========================================================
    // ACCEPT REQUEST
    // DONOR ACCEPTS NGO REQUEST
    // =========================================================

    public DonationRequest acceptRequest(Integer id) {

        DonationRequest request =
                requestRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Request not found"
                                )
                        );


        if (!"PENDING".equals(request.getStatus())) {

            throw new RuntimeException(
                    "Only pending requests can be accepted."
            );
        }


        Donation donation =
                request.getDonation();


        String donationQuantity =
                donation.getQuantity();


        String[] parts =
                donationQuantity.trim()
                        .split("\\s+", 2);


        double availableQty;

        try {

            availableQty =
                    Double.parseDouble(parts[0]);

        } catch (NumberFormatException e) {

            throw new RuntimeException(
                    "Invalid donation quantity."
            );
        }


        String unit =
                parts.length > 1
                        ? parts[1]
                        : "";


        double requestedQty =
                request.getRequestedQuantity();


        double remainingQty =
                availableQty - requestedQty;


        if (remainingQty < 0) {

            throw new RuntimeException(
                    "Not enough quantity available."
            );
        }


        // =====================================================
        // UPDATE REMAINING DONATION QUANTITY
        // =====================================================

        if (remainingQty == 0) {

            donation.setQuantity(
                    "0 " + unit
            );

            donation.setStatus(
                    DonationStatus.ACCEPTED
            );

        } else {

            donation.setQuantity(
                    formatQuantity(remainingQty)
                            + " " + unit
            );

            donation.setStatus(
                    DonationStatus.AVAILABLE
            );
        }


        donationRepository.save(donation);


        // =====================================================
        // REQUEST STATUS
        // =====================================================

        request.setStatus("ACCEPTED");

        return requestRepository.save(request);
    }


    // =========================================================
    // NGO CONFIRMS PICKUP
    // ACCEPTED → PICKED_UP
    // =========================================================

    public DonationRequest confirmPickup(Integer id) {

        DonationRequest request =
                requestRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Request not found"
                                )
                        );


        if (!"ACCEPTED".equals(request.getStatus())) {

            throw new RuntimeException(
                    "Pickup can be confirmed only for accepted requests."
            );
        }


        request.setStatus("PICKED_UP");

        return requestRepository.save(request);
    }


    // =========================================================
    // NGO COMPLETES DONATION
    // PICKED_UP → COMPLETED
    // =========================================================

    public DonationRequest completeDonation(Integer id) {

        DonationRequest request =
                requestRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Request not found"
                                )
                        );


        if (!"PICKED_UP".equals(request.getStatus())) {

            throw new RuntimeException(
                    "Donation can be completed only after pickup."
            );
        }


        request.setStatus("COMPLETED");

        return requestRepository.save(request);
    }


    // =========================================================
    // REJECT REQUEST
    // =========================================================

    public DonationRequest rejectRequest(Integer id) {

        DonationRequest request =
                requestRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Donation request not found"
                                )
                        );


        if (!"PENDING".equals(request.getStatus())) {

            throw new RuntimeException(
                    "Only pending requests can be rejected."
            );
        }


        request.setStatus("REJECTED");

        return requestRepository.save(request);
    }


    // =========================================================
    // GET REQUESTS BY NGO
    // =========================================================

    public List<DonationRequest> getRequestsByNgo(
            Integer ngoId) {

        User ngo =
                userRepository.findById(ngoId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "NGO not found"
                                )
                        );

        return requestRepository.findByNgo(ngo);
    }


    // =========================================================
    // FORMAT QUANTITY
    // =========================================================

    private String formatQuantity(double quantity) {

        if (quantity == (long) quantity) {

            return String.valueOf(
                    (long) quantity
            );
        }

        return String.valueOf(quantity);
    }
}