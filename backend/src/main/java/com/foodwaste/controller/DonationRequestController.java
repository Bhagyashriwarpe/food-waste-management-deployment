package com.foodwaste.controller;

import com.foodwaste.entity.DonationRequest;
import com.foodwaste.service.DonationRequestService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "http://localhost:3000")
public class DonationRequestController {

    @Autowired
    private DonationRequestService service;


    // =========================================================
    // CREATE REQUEST
    // =========================================================

    @PostMapping("/create")
    public DonationRequest createRequest(
            @RequestBody DonationRequest request) {

        return service.createRequest(request);
    }


    // =========================================================
    // GET ALL REQUESTS
    // =========================================================

    @GetMapping("/all")
    public List<DonationRequest> getAll() {

        return service.getAllRequests();
    }


    // =========================================================
    // GET PENDING REQUESTS
    // =========================================================

    @GetMapping("/pending")
    public List<DonationRequest> pending() {

        return service.getPendingRequests();
    }


    // =========================================================
    // GET NGO REQUESTS
    // =========================================================

    @GetMapping("/ngo/{id}")
    public List<DonationRequest> getByNgo(
            @PathVariable Integer id) {

        return service.getRequestsByNgo(id);
    }


    // =========================================================
    // DONOR ACCEPTS REQUEST
    // PENDING → ACCEPTED
    // =========================================================

    @PutMapping("/accept/{id}")
    public DonationRequest accept(
            @PathVariable Integer id) {

        return service.acceptRequest(id);
    }


    // =========================================================
    // NGO CONFIRMS PICKUP
    // ACCEPTED → PICKED_UP
    // =========================================================

    @PutMapping("/pickup/{id}")
    public DonationRequest pickup(
            @PathVariable Integer id) {

        return service.confirmPickup(id);
    }


    // =========================================================
    // NGO COMPLETES DONATION
    // PICKED_UP → COMPLETED
    // =========================================================

    @PutMapping("/complete/{id}")
    public DonationRequest complete(
            @PathVariable Integer id) {

        return service.completeDonation(id);
    }


    // =========================================================
    // REJECT REQUEST
    // =========================================================

    @PutMapping("/reject/{id}")
    public DonationRequest reject(
            @PathVariable Integer id) {

        return service.rejectRequest(id);
    }
}