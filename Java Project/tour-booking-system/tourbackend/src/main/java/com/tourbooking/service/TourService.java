package com.tourbooking.service;

import com.tourbooking.model.Tour;
import com.tourbooking.repository.TourRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TourService {

    @Autowired
    private TourRepository tourRepository;

    // Create a new tour
    public Tour createTour(Tour tour) {
        return tourRepository.save(tour);
    }

    // Get all tours
    public List<Tour> getAllTours() {
        return tourRepository.findAll();
    }

    // Get a tour by ID
    public Tour getTourById(Long id) {
        Optional<Tour> tour = tourRepository.findById(id);
        return tour.orElse(null);  // Return null if tour is not found
    }

    // Update a tour
    public Tour updateTour(Long id, Tour tourDetails) {
        Optional<Tour> optionalTour = tourRepository.findById(id);
        if (optionalTour.isPresent()) {
            Tour tour = optionalTour.get();
            tour.setTourName(tourDetails.getTourName());  // Corrected method name
            tour.setDescription(tourDetails.getDescription());
            tour.setLocation(tourDetails.getLocation());  // Corrected method name
            tour.setPrice(tourDetails.getPrice());
            return tourRepository.save(tour);
        }
        return null;  // Return null if tour not found
    }

    // Delete a tour
    public void deleteTour(Long id) {
        tourRepository.deleteById(id);
    }
}
