package com.foodwaste.controller;


import com.foodwaste.entity.Feedback;
import com.foodwaste.service.FeedbackService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/feedback")
@CrossOrigin("*")
public class FeedbackController {


    @Autowired
    private FeedbackService feedbackService;


    // =========================================================
    // ADD FEEDBACK
    //
    // NGO uses this to give feedback
    // =========================================================

    @PostMapping("/add")
    public Feedback addFeedback(
            @RequestBody Feedback feedback) {

        return feedbackService.addFeedback(
                feedback
        );

    }


    // =========================================================
    // GET FEEDBACK BY DONATION
    // =========================================================

    @GetMapping("/donation/{id}")
    public List<Feedback> getByDonation(
            @PathVariable Integer id) {

        return feedbackService.getByDonation(
                id
        );

    }


    // =========================================================
    // GET FEEDBACK GIVEN BY NGO
    // =========================================================

    @GetMapping("/ngo/{id}")
    public List<Feedback> getByNgo(
            @PathVariable Integer id) {

        return feedbackService.getByNgo(
                id
        );

    }


    // =========================================================
    // GET FEEDBACK RECEIVED BY DONOR
    //
    // Donor dashboard uses this endpoint
    // =========================================================

    @GetMapping("/donor/{id}")
    public List<Feedback> getByDonor(
            @PathVariable Integer id) {

        return feedbackService.getByDonor(
                id
        );

    }

}