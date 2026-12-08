package com.foodwaste.entity;


import jakarta.persistence.*;

import java.time.LocalDateTime;


@Entity
@Table(name = "feedback")
public class Feedback {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer feedbackId;



    // Donation for which feedback is given

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "donation_id")
    private Donation donation;



    // NGO who gives feedback

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "ngo_id")
    private User ngo;



    // Rating 1-5

    private Integer rating;



    // NGO message

    private String comment;



    private LocalDateTime feedbackTime;



    public Feedback(){
    }



    @PrePersist
    public void beforeSave(){

        feedbackTime = LocalDateTime.now();

    }





    public Integer getFeedbackId() {
        return feedbackId;
    }


    public void setFeedbackId(Integer feedbackId) {
        this.feedbackId = feedbackId;
    }



    public Donation getDonation() {
        return donation;
    }


    public void setDonation(Donation donation) {
        this.donation = donation;
    }



    public User getNgo() {
        return ngo;
    }


    public void setNgo(User ngo) {
        this.ngo = ngo;
    }



    public Integer getRating() {
        return rating;
    }


    public void setRating(Integer rating) {
        this.rating = rating;
    }



    public String getComment() {
        return comment;
    }


    public void setComment(String comment) {
        this.comment = comment;
    }



    public LocalDateTime getFeedbackTime() {
        return feedbackTime;
    }


    public void setFeedbackTime(LocalDateTime feedbackTime) {
        this.feedbackTime = feedbackTime;
    }

}
