package com.tourbooking.service;

import com.tourbooking.model.User;
import com.tourbooking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }

    public User updateUser(Long id, User userDetails) {
        User user = userRepository.findById(id).orElse(null);

        if (user != null) {
            // Update the user's details here, based on userDetails
            user.setUsername(userDetails.getUsername());  // Correct field name
            user.setPassword(userDetails.getPassword());
            user.setEmail(userDetails.getEmail());
            // Save updated user
            return userRepository.save(user);
        }
        return null;  // Return null if user not found
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
