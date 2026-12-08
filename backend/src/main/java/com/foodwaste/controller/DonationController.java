package com.foodwaste.controller;


import com.foodwaste.entity.Donation;
import com.foodwaste.entity.User;
import com.foodwaste.service.DonationService;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


import java.util.List;



@RestController
@RequestMapping("/api/donations")
@CrossOrigin(origins = "http://localhost:3000")
public class DonationController {



    @Autowired
    private DonationService donationService;





    // ==========================
    // ADD DONATION
    // ==========================

    @PostMapping("/add")
    public Donation addDonation(
            @RequestBody Donation donation) {


        return donationService.addDonation(donation);

    }

    // DELETE DONATION

    @DeleteMapping("/{id}")
    public String deleteDonation(
            @PathVariable Integer id){

        donationService.deleteDonation(id);

        return "Donation deleted successfully";
    }





    // ==========================
    // GET ALL DONATIONS
    // ==========================

    @GetMapping("/all")
    public List<Donation> getAllDonations() {


        return donationService.getAllDonations();

    }







    // ==========================
    // GET AVAILABLE DONATIONS
    // ==========================

    @GetMapping("/available")
    public List<Donation> getAvailableDonations() {


        return donationService.getAvailableDonations();

    }







    // ==========================
    // GET ACCEPTED DONATIONS
    // ==========================

    @GetMapping("/accepted")
    public List<Donation> getAcceptedDonations() {


        return donationService.getAcceptedDonations();

    }







    // ==========================
    // GET DONATIONS BY DONOR
    // ==========================

    @GetMapping("/donor/{id}")
    public List<Donation> getDonationsByDonor(
            @PathVariable Integer id) {


        User donor = new User();

        donor.setId(id);


        return donationService.getDonationsByDonor(donor);

    }







    // ==========================
    // UPDATE DONATION
    // ==========================

    @PutMapping("/update/{id}")
    public Donation updateDonation(
            @PathVariable Integer id,
            @RequestBody Donation donation) {


        return donationService.updateDonation(id, donation);

    }







    // ==========================
    // ACCEPT DONATION
    // ==========================

    @PutMapping("/{id}/accept")
    public Donation acceptDonation(
            @PathVariable Integer id) {


        return donationService.acceptDonation(id);

    }







    // ==========================
    // PICKUP FOOD
    // ==========================

    @PutMapping("/pickup/{id}")
    public Donation pickupDonation(
            @PathVariable Integer id) {


        return donationService.markPickedUp(id);

    }







    // ==========================
    // COMPLETE DONATION
    // ==========================

    @PutMapping("/{id}/complete")
    public Donation completeDonation(
            @PathVariable Integer id) {


        return donationService.completeDonation(id);

    }


}