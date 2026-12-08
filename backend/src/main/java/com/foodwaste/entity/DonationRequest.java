package com.foodwaste.entity;


import jakarta.persistence.*;

import java.time.LocalDateTime;


@Entity
@Table(name = "donation_requests")
public class DonationRequest {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "request_id")
    private Integer requestId;



    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "food_id")
    private Donation donation;



    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "ngo_id")
    private User ngo;



    @Column(name = "requested_quantity", nullable = false)
    private Integer requestedQuantity;



    // PENDING / ACCEPTED / REJECTED
    @Column(name = "status")
    private String status;



    @Column(name = "feedback")
    private String feedback;



    @Column(name = "request_time")
    private LocalDateTime requestTime;



    public DonationRequest() {
    }



    @PrePersist
    public void beforeSave(){

        if(requestTime == null){
            requestTime = LocalDateTime.now();
        }


        if(status == null){
            status = "PENDING";
        }

    }



    public Integer getRequestId() {
        return requestId;
    }


    public void setRequestId(Integer requestId) {
        this.requestId = requestId;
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


    public Integer getRequestedQuantity() {
        return requestedQuantity;
    }


    public void setRequestedQuantity(Integer requestedQuantity) {
        this.requestedQuantity = requestedQuantity;
    }


    public String getStatus() {
        return status;
    }


    public void setStatus(String status) {
        this.status = status;
    }


    public String getFeedback() {
        return feedback;
    }


    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }


    public LocalDateTime getRequestTime() {
        return requestTime;
    }


    public void setRequestTime(LocalDateTime requestTime) {
        this.requestTime = requestTime;
    }

}