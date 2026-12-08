package com.foodwaste.service;

import com.foodwaste.dto.AdminStatsDTO;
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
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DonationRepository donationRepository;

    @Autowired
    private DonationRequestRepository requestRepository;

    @Autowired
    private FeedbackRepository feedbackRepository;

    // View All Users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // View All Donations
    public List<Donation> getAllDonations() {
        return donationRepository.findAll();
    }

    // View All Requests
    public List<DonationRequest> getAllRequests() {
        return requestRepository.findAll();
    }

    // View All Feedback
    public List<Feedback> getAllFeedbacks() {
        return feedbackRepository.findAll();
    }

    // Delete User
    @Transactional
    public String deleteUser(Integer id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        // Delete NGO related data
        requestRepository.deleteByNgo(user);
        feedbackRepository.deleteByNgo(user);

        // Delete User
        userRepository.delete(user);

        return "User deleted successfully";
    }

    // Delete Donation
    @Transactional
    public String deleteDonation(Integer id) {

        Donation donation = donationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Donation not found"));

        // Delete related records
        requestRepository.deleteByDonation(donation);
        feedbackRepository.deleteByDonation(donation);

        // Delete donation
        donationRepository.delete(donation);

        return "Donation deleted successfully";
    }

    // Dashboard Statistics
    public AdminStatsDTO getStats() {

        AdminStatsDTO stats = new AdminStatsDTO();

        stats.setTotalUsers(userRepository.count());
        stats.setTotalDonations(donationRepository.count());
        stats.setTotalRequests(requestRepository.count());
        stats.setTotalFeedbacks(feedbackRepository.count());

        return stats;
    }
}