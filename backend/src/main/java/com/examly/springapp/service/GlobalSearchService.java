package com.examly.springapp.service;

import com.examly.springapp.model.Timetable;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.TimetableRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class GlobalSearchService {

    private final UserRepository userRepository;
    private final TimetableRepository timetableRepository;

    public GlobalSearchService(UserRepository userRepository, TimetableRepository timetableRepository) {
        this.userRepository = userRepository;
        this.timetableRepository = timetableRepository;
    }

    public Map<String, Object> performGlobalSearch(String query) {
        String searchTerm = query != null ? query.trim().toLowerCase() : "";

        List<User> matchingUsers = userRepository.findAll().stream()
                .filter(u -> u.getName().toLowerCase().contains(searchTerm) ||
                             u.getEmail().toLowerCase().contains(searchTerm) ||
                             (u.getAdmissionOrEmployeeNo() != null && u.getAdmissionOrEmployeeNo().toLowerCase().contains(searchTerm)) ||
                             (u.getGradeBand() != null && u.getGradeBand().toLowerCase().contains(searchTerm)))
                .collect(Collectors.toList());

        List<Timetable> matchingSlots = timetableRepository.findAll().stream()
                .filter(t -> t.getSubject().toLowerCase().contains(searchTerm) ||
                             t.getClassSection().toLowerCase().contains(searchTerm) ||
                             (t.getRoomId() != null && t.getRoomId().toLowerCase().contains(searchTerm)))
                .collect(Collectors.toList());

        Map<String, Object> results = new HashMap<>();
        results.put("query", query);
        results.put("users", matchingUsers);
        results.put("timetables", matchingSlots);
        results.put("totalUserMatches", matchingUsers.size());
        results.put("totalTimetableMatches", matchingSlots.size());

        return results;
    }
}
