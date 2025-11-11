package com.tourbooking.service;

import com.tourbooking.model.Booking;
import com.tourbooking.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    // Create a new booking
    public Booking createBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    // Get all bookings
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // Get a booking by ID
    public Booking getBookingById(Long id) {
        Optional<Booking> booking = bookingRepository.findById(id);
        return booking.orElse(null);  // Return null if not found
    }

    // Update a booking
    public Booking updateBooking(Long id, Booking booking) {
        Optional<Booking> existingBooking = bookingRepository.findById(id);
        if (existingBooking.isPresent()) {
            Booking updatedBooking = existingBooking.get();
            updatedBooking.setUser(booking.getUser());
            updatedBooking.setTour(booking.getTour());
            updatedBooking.setBookingDate(booking.getBookingDate());
            return bookingRepository.save(updatedBooking);
        }
        return null;  // Return null if booking not found
    }

    // Delete a booking
    public void deleteBooking(Long id) {
        bookingRepository.deleteById(id);
    }
}
