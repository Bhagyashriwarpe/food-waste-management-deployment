package com.foodwaste.controller;

import com.foodwaste.dto.AdminStatsDTO;
import com.foodwaste.entity.Donation;
import com.foodwaste.entity.DonationRequest;
import com.foodwaste.entity.Feedback;
import com.foodwaste.entity.User;
import com.foodwaste.service.AdminService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private AdminService adminService;

    // Get All Users
    @GetMapping("/users")
    public List<User> getUsers() {
        return adminService.getAllUsers();
    }

    // Get All Donations
    @GetMapping("/donations")
    public List<Donation> getDonations() {
        return adminService.getAllDonations();
    }

    // Get All Requests
    @GetMapping("/requests")
    public List<DonationRequest> getRequests() {
        return adminService.getAllRequests();
    }

    // Get All Feedback
    @GetMapping("/feedback")
    public List<Feedback> getFeedback() {
        return adminService.getAllFeedbacks();
    }

    // Delete User
    @DeleteMapping("/users/{id}")
    public String deleteUser(@PathVariable Integer id) {

        return adminService.deleteUser(id);

    }

    // Delete Donation
    @DeleteMapping("/donations/{id}")
    public String deleteDonation(@PathVariable Integer id) {

        return adminService.deleteDonation(id);

    }

    // Dashboard Statistics
    @GetMapping("/stats")
    public AdminStatsDTO getStats() {
        return adminService.getStats();
    }

}