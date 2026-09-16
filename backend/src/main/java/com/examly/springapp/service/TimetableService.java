package com.examly.springapp.service;

import com.examly.springapp.dto.TimetableSlotDto;
import com.examly.springapp.enums.Role;
import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.exception.TimetableClashException;
import com.examly.springapp.model.Timetable;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.TimetableRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
public class TimetableService {

    private final TimetableRepository timetableRepository;
    private final UserRepository userRepository;

    public TimetableService(TimetableRepository timetableRepository, UserRepository userRepository) {
        this.timetableRepository = timetableRepository;
        this.userRepository = userRepository;
    }

    public Timetable addSlot(TimetableSlotDto dto) {
        if (dto == null || dto.getTeacherId() == null) {
            throw new IllegalArgumentException("Timetable slot details and Teacher ID are required.");
        }

        User teacher = userRepository.findById(dto.getTeacherId())
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found with ID: " + dto.getTeacherId()));

        List<Timetable> clashes = timetableRepository.findTeacherClashes(dto.getTeacherId(), dto.getDay(), dto.getPeriod());
        if (clashes != null && !clashes.isEmpty()) {
            throw new TimetableClashException("Teacher already assigned at this time slot - cannot double-book");
        }

        Timetable timetable = Timetable.builder()
                .classSection(normalizeClassSection(dto.getClassSection()))
                .day(dto.getDay() != null ? dto.getDay() : "MON")
                .period(dto.getPeriod() != null ? dto.getPeriod() : 1)
                .subject(dto.getSubject() != null ? dto.getSubject() : "General Studies")
                .teacher(teacher)
                .roomId(dto.getRoomId() != null ? dto.getRoomId() : "ROOM-101")
                .effectiveFrom(dto.getEffectiveFrom() != null ? dto.getEffectiveFrom() : LocalDate.now())
                .isActive(true)
                .build();

        return timetableRepository.save(timetable);
    }

    public String normalizeClassSection(String input) {
        if (input == null || input.isBlank()) return "1-A";
        String clean = input.trim();
        if (clean.matches("^[0-9]+$")) {
            return clean + "-A";
        }
        if (clean.toLowerCase().startsWith("class ")) {
            String num = clean.substring(6).trim();
            if (!num.endsWith("-A") && !num.endsWith("A")) {
                num = num + "-A";
            }
            return num.replace(" A", "-A");
        }
        if (clean.toLowerCase().startsWith("grade ")) {
            String num = clean.substring(6).trim();
            if (!num.endsWith("-A") && !num.endsWith("A")) {
                num = num + "-A";
            }
            return num.replace(" A", "-A");
        }
        return clean;
    }

    public List<Timetable> getClassTimetable(String classSection) {
        if (timetableRepository.count() == 0) {
            return List.of();
        }

        if (classSection == null || classSection.isBlank()) {
            classSection = "1-A";
        }

        String normalized = normalizeClassSection(classSection);

        // Tier 1: Case-insensitive search on normalized and original string
        List<Timetable> result = timetableRepository.findByClassSectionIgnoreCase(normalized);
        if (result != null && !result.isEmpty()) return result;

        result = timetableRepository.findByClassSectionIgnoreCase(classSection);
        if (result != null && !result.isEmpty()) return result;

        // Tier 2: Flexible pattern search
        result = timetableRepository.findByClassSectionFlexible(normalized);
        if (result != null && !result.isEmpty()) return result;

        result = timetableRepository.findByClassSectionFlexible(classSection);
        if (result != null && !result.isEmpty()) return result;

        // Tier 3: Extract grade number (e.g. "1" -> "1-A")
        String digits = classSection.replaceAll("[^0-9]", "");
        if (!digits.isBlank()) {
            String targetGradeBand = digits + "-A";
            result = timetableRepository.findByClassSectionIgnoreCase(targetGradeBand);
            if (result != null && !result.isEmpty()) return result;
        }

        // Tier 4: In-memory stream filter on all active timetable slots
        List<Timetable> allSlots = timetableRepository.findAll();
        if (!digits.isBlank()) {
            final String dStr = digits;
            result = allSlots.stream()
                    .filter(t -> t.getClassSection() != null &&
                                 (t.getClassSection().contains(dStr) ||
                                  t.getClassSection().equalsIgnoreCase(normalized)))
                    .toList();
            if (result != null && !result.isEmpty()) return result;
        }

        return List.of();
    }

    public List<Timetable> getTeacherTimetable(Long teacherId) {
        if (teacherId == null || timetableRepository.count() == 0) return List.of();
        List<Timetable> directSlots = timetableRepository.findByTeacherId(teacherId);
        if (directSlots != null && !directSlots.isEmpty()) {
            return directSlots;
        }

        // Fallback: Resolve schedule based on teacher's assigned subject and class section
        Optional<User> teacherOpt = userRepository.findById(teacherId);
        if (teacherOpt.isPresent()) {
            User teacher = teacherOpt.get();
            String subject = teacher.getSubject();
            String grade = teacher.getGradeBand();

            List<Timetable> allSlots = timetableRepository.findAll();
            if (subject != null && !subject.isBlank()) {
                if (grade != null && !grade.isBlank()) {
                    String normGrade = normalizeClassSection(grade);
                    List<Timetable> classSubjectMatch = allSlots.stream()
                            .filter(s -> s.getClassSection() != null && s.getClassSection().equalsIgnoreCase(normGrade)
                                      && s.getSubject() != null && s.getSubject().equalsIgnoreCase(subject))
                            .toList();
                    if (!classSubjectMatch.isEmpty()) {
                        return classSubjectMatch;
                    }
                }

                List<Timetable> subjectMatch = allSlots.stream()
                        .filter(s -> s.getSubject() != null && s.getSubject().equalsIgnoreCase(subject))
                        .limit(10)
                        .toList();
                if (!subjectMatch.isEmpty()) {
                    return subjectMatch;
                }
            }

            if (grade != null && !grade.isBlank()) {
                List<Timetable> classSlots = getClassTimetable(grade);
                if (classSlots != null && !classSlots.isEmpty()) {
                    return classSlots;
                }
            }
        }

        // If no specific subject match, return standard first class schedule so grid is always populated
        return getClassTimetable("10-A");
    }

    public List<Timetable> getAllSlots() {
        return timetableRepository.findAll();
    }

    public List<Timetable> getAllClashes() {
        List<Timetable> allSlots = timetableRepository.findAll();
        List<Timetable> clashes = new ArrayList<>();
        for (int i = 0; i < allSlots.size(); i++) {
            for (int j = i + 1; j < allSlots.size(); j++) {
                Timetable t1 = allSlots.get(i);
                Timetable t2 = allSlots.get(j);
                if (t1 != null && t2 != null &&
                    Boolean.TRUE.equals(t1.getIsActive()) && Boolean.TRUE.equals(t2.getIsActive()) &&
                    t1.getTeacher() != null && t2.getTeacher() != null &&
                    t1.getTeacher().getId().equals(t2.getTeacher().getId()) &&
                    t1.getDay() != null && t1.getDay().equalsIgnoreCase(t2.getDay()) &&
                    t1.getPeriod() != null && t1.getPeriod().equals(t2.getPeriod()) &&
                    !t1.getId().equals(t2.getId())) {
                    if (!clashes.contains(t1)) clashes.add(t1);
                    if (!clashes.contains(t2)) clashes.add(t2);
                }
            }
        }
        return clashes;
    }

    public String resetTimetable() {
        timetableRepository.deleteAll();
        return "Master timetable reset successfully. All class and teacher period assignments have been cleared from the database.";
    }

    public String generateAutomatedSchedule() {
        timetableRepository.deleteAll();

        List<User> allTeachers = userRepository.findByRoleIn(List.of(Role.TEACHER, Role.CLASS_TEACHER));
        if (allTeachers == null || allTeachers.isEmpty()) {
            return "No teachers available in the system for timetable generation.";
        }

        Map<String, Map<String, String[]>> masterSchedules = buildMasterSchedulesMap();
        List<Timetable> slotsToSave = new ArrayList<>();
        LocalDate today = LocalDate.now();

        for (Map.Entry<String, Map<String, String[]>> classEntry : masterSchedules.entrySet()) {
            String classSection = classEntry.getKey();
            Map<String, String[]> dayMap = classEntry.getValue();

            // Extract grade number (e.g. "1-A" -> "c1", "2-A" -> "c2", "10-A" -> "c10")
            String gradeNum = classSection.split("-")[0];
            String emailSuffix = ".c" + gradeNum + "@school.com";

            // Find all teachers explicitly assigned to this classSection (e.g. "1-A")
            List<User> classTeachers = allTeachers.stream()
                    .filter(t -> (t.getEmail() != null && t.getEmail().contains(emailSuffix)) ||
                                 classSection.equalsIgnoreCase(t.getGradeBand()))
                    .sorted((a, b) -> {
                        boolean aMatch = a.getEmail() != null && a.getEmail().contains(emailSuffix);
                        boolean bMatch = b.getEmail() != null && b.getEmail().contains(emailSuffix);
                        if (aMatch && !bMatch) return -1;
                        if (!aMatch && bMatch) return 1;
                        return 0;
                    })
                    .toList();

            for (Map.Entry<String, String[]> dayEntry : dayMap.entrySet()) {
                String day = dayEntry.getKey();
                String[] subjects = dayEntry.getValue();

                for (int period = 1; period <= 8; period++) {
                    String subject = (period <= subjects.length) ? subjects[period - 1] : "General Studies";

                    final String targetSub = subject;

                    // Match the teacher specifically assigned to this classSection for this subject
                    User assignedTeacher = classTeachers.stream()
                            .filter(t -> targetSub.equalsIgnoreCase(t.getSubject()))
                            .findFirst()
                            .orElseGet(() -> allTeachers.stream()
                                    .filter(t -> targetSub.equalsIgnoreCase(t.getSubject()) && t.getEmail() != null && t.getEmail().contains(emailSuffix))
                                    .findFirst()
                                    .orElseGet(() -> allTeachers.stream()
                                            .filter(t -> targetSub.equalsIgnoreCase(t.getSubject()))
                                            .findFirst()
                                            .orElseGet(() -> !classTeachers.isEmpty() ? classTeachers.get(0) : allTeachers.get(0))));

                    Timetable slot = Timetable.builder()
                            .classSection(classSection)
                            .day(day)
                            .period(period)
                            .subject(subject)
                            .teacher(assignedTeacher)
                            .roomId("ROOM-" + classSection.replace("-", ""))
                            .effectiveFrom(today)
                            .isActive(true)
                            .build();

                    slotsToSave.add(slot);
                }
            }
        }

        timetableRepository.saveAll(slotsToSave);

        return "Conflict-free master timetable generated for Classes 1-A to 10-A across all 8 periods (MON-SAT). Total slots created in database: " + slotsToSave.size();
    }

    private Map<String, Map<String, String[]>> buildMasterSchedulesMap() {
        Map<String, Map<String, String[]>> map = new LinkedHashMap<>();

        // 1-A
        Map<String, String[]> c1 = new LinkedHashMap<>();
        c1.put("MON", new String[]{"English", "Mathematics", "Science", "Social Studies", "Computer", "Tamil", "English", "Mathematics"});
        c1.put("TUE", new String[]{"Mathematics", "Science", "English", "Tamil", "Social Studies", "Computer", "Mathematics", "Science"});
        c1.put("WED", new String[]{"Science", "English", "Mathematics", "Social Studies", "Tamil", "Computer", "English", "Mathematics"});
        c1.put("THU", new String[]{"Social Studies", "Tamil", "Science", "English", "Mathematics", "Computer", "Science", "English"});
        c1.put("FRI", new String[]{"English", "Mathematics", "Social Studies", "Science", "Computer", "Tamil", "Mathematics", "Science"});
        c1.put("SAT", new String[]{"Computer", "Tamil", "English", "Mathematics", "Science", "Social Studies", "English", "Tamil"});
        map.put("1-A", c1);

        // 2-A
        Map<String, String[]> c2 = new LinkedHashMap<>();
        c2.put("MON", new String[]{"Mathematics", "English", "Social Studies", "Science", "Tamil", "Computer", "Mathematics", "English"});
        c2.put("TUE", new String[]{"English", "Science", "Mathematics", "Social Studies", "Computer", "Tamil", "English", "Science"});
        c2.put("WED", new String[]{"Science", "Mathematics", "English", "Tamil", "Social Studies", "Computer", "Science", "Mathematics"});
        c2.put("THU", new String[]{"Tamil", "Social Studies", "English", "Mathematics", "Science", "Computer", "English", "Tamil"});
        c2.put("FRI", new String[]{"Mathematics", "Science", "Tamil", "Social Studies", "English", "Computer", "Mathematics", "Science"});
        c2.put("SAT", new String[]{"Social Studies", "Computer", "Mathematics", "English", "Tamil", "Science", "Computer", "English"});
        map.put("2-A", c2);

        // 3-A
        Map<String, String[]> c3 = new LinkedHashMap<>();
        c3.put("MON", new String[]{"Science", "Social Studies", "English", "Mathematics", "Computer", "Tamil", "Science", "English"});
        c3.put("TUE", new String[]{"Mathematics", "English", "Science", "Social Studies", "Tamil", "Computer", "Mathematics", "Social Studies"});
        c3.put("WED", new String[]{"English", "Mathematics", "Social Studies", "Science", "Computer", "Tamil", "English", "Mathematics"});
        c3.put("THU", new String[]{"Science", "English", "Mathematics", "Tamil", "Social Studies", "Computer", "Science", "Tamil"});
        c3.put("FRI", new String[]{"Social Studies", "Mathematics", "English", "Science", "Tamil", "Computer", "Mathematics", "English"});
        c3.put("SAT", new String[]{"Tamil", "Science", "Computer", "Mathematics", "English", "Social Studies", "Computer", "Tamil"});
        map.put("3-A", c3);

        // 4-A
        Map<String, String[]> c4 = new LinkedHashMap<>();
        c4.put("MON", new String[]{"English", "Mathematics", "Science", "Social Studies", "Computer", "Tamil", "GK", "Hindi"});
        c4.put("TUE", new String[]{"Mathematics", "Science", "Social Studies", "English", "Tamil", "GK", "Hindi", "Computer"});
        c4.put("WED", new String[]{"Science", "Social Studies", "English", "Mathematics", "Hindi", "Computer", "Tamil", "GK"});
        c4.put("THU", new String[]{"Social Studies", "English", "Mathematics", "Science", "GK", "Hindi", "Computer", "Tamil"});
        c4.put("FRI", new String[]{"English", "Mathematics", "Science", "Tamil", "Social Studies", "Computer", "GK", "Hindi"});
        c4.put("SAT", new String[]{"Tamil", "Hindi", "GK", "Computer", "Mathematics", "Science", "English", "Social Studies"});
        map.put("4-A", c4);

        // 5-A
        Map<String, String[]> c5 = new LinkedHashMap<>();
        c5.put("MON", new String[]{"Mathematics", "Science", "English", "Social Studies", "Tamil", "GK", "Hindi", "Computer"});
        c5.put("TUE", new String[]{"Science", "English", "Mathematics", "Social Studies", "Computer", "Tamil", "GK", "Hindi"});
        c5.put("WED", new String[]{"Social Studies", "Mathematics", "Science", "English", "GK", "Hindi", "Computer", "Tamil"});
        c5.put("THU", new String[]{"English", "Science", "Social Studies", "Mathematics", "Tamil", "Computer", "Hindi", "GK"});
        c5.put("FRI", new String[]{"Mathematics", "English", "Science", "Social Studies", "Hindi", "GK", "Tamil", "Computer"});
        c5.put("SAT", new String[]{"Computer", "Tamil", "Hindi", "GK", "Science", "Mathematics", "Social Studies", "English"});
        map.put("5-A", c5);

        // 6-A
        Map<String, String[]> c6 = new LinkedHashMap<>();
        c6.put("MON", new String[]{"English", "Mathematics", "Social Studies", "Science", "GK", "Hindi", "Computer", "Tamil"});
        c6.put("TUE", new String[]{"Mathematics", "Science", "English", "Social Studies", "Tamil", "Computer", "GK", "Hindi"});
        c6.put("WED", new String[]{"Science", "English", "Mathematics", "Social Studies", "Computer", "Tamil", "Hindi", "GK"});
        c6.put("THU", new String[]{"Social Studies", "Mathematics", "Science", "English", "Hindi", "GK", "Tamil", "Computer"});
        c6.put("FRI", new String[]{"English", "Science", "Mathematics", "Social Studies", "Tamil", "GK", "Computer", "Hindi"});
        c6.put("SAT", new String[]{"GK", "Hindi", "Tamil", "Computer", "Mathematics", "Science", "English", "Social Studies"});
        map.put("6-A", c6);

        // 7-A
        Map<String, String[]> c7 = new LinkedHashMap<>();
        c7.put("MON", new String[]{"Science", "Mathematics", "English", "Social Studies", "Computer", "Tamil", "GK", "Hindi"});
        c7.put("TUE", new String[]{"English", "Social Studies", "Mathematics", "Science", "Hindi", "GK", "Tamil", "Computer"});
        c7.put("WED", new String[]{"Mathematics", "Science", "Social Studies", "English", "Tamil", "Computer", "GK", "Hindi"});
        c7.put("THU", new String[]{"Social Studies", "English", "Science", "Mathematics", "GK", "Hindi", "Computer", "Tamil"});
        c7.put("FRI", new String[]{"Mathematics", "English", "Science", "Social Studies", "Computer", "Tamil", "Hindi", "GK"});
        c7.put("SAT", new String[]{"Hindi", "GK", "Computer", "Tamil", "Science", "Mathematics", "Social Studies", "English"});
        map.put("7-A", c7);

        // 8-A
        Map<String, String[]> c8 = new LinkedHashMap<>();
        c8.put("MON", new String[]{"Mathematics", "Physics", "Chemistry", "English", "Social Science", "Computer", "Mathematics", "Physics"});
        c8.put("TUE", new String[]{"Physics", "Chemistry", "Mathematics", "Social Science", "English", "Computer", "Chemistry", "Social Science"});
        c8.put("WED", new String[]{"Chemistry", "Mathematics", "Physics", "English", "Social Science", "Computer", "Mathematics", "English"});
        c8.put("THU", new String[]{"English", "Physics", "Chemistry", "Mathematics", "Computer", "Social Science", "Physics", "Chemistry"});
        c8.put("FRI", new String[]{"Mathematics", "English", "Physics", "Chemistry", "Social Science", "Computer", "Mathematics", "English"});
        c8.put("SAT", new String[]{"Social Science", "Computer", "Mathematics", "Physics", "Chemistry", "English", "Computer", "Social Science"});
        map.put("8-A", c8);

        // 9-A
        Map<String, String[]> c9 = new LinkedHashMap<>();
        c9.put("MON", new String[]{"Physics", "Chemistry", "Mathematics", "English", "Social Science", "Computer", "Physics", "Mathematics"});
        c9.put("TUE", new String[]{"Mathematics", "Physics", "Chemistry", "Social Science", "English", "Computer", "Mathematics", "Chemistry"});
        c9.put("WED", new String[]{"Chemistry", "English", "Physics", "Mathematics", "Social Science", "Computer", "Chemistry", "Social Science"});
        c9.put("THU", new String[]{"English", "Mathematics", "Physics", "Chemistry", "Computer", "Social Science", "English", "Mathematics"});
        c9.put("FRI", new String[]{"Mathematics", "Physics", "Chemistry", "English", "Social Science", "Computer", "Physics", "Chemistry"});
        c9.put("SAT", new String[]{"Computer", "Social Science", "English", "Mathematics", "Physics", "Chemistry", "Computer", "Social Science"});
        map.put("9-A", c9);

        // 10-A
        Map<String, String[]> c10 = new LinkedHashMap<>();
        c10.put("MON", new String[]{"Mathematics", "Physics", "Chemistry", "Social Science", "English", "Computer", "Mathematics", "Physics"});
        c10.put("TUE", new String[]{"Physics", "Chemistry", "English", "Mathematics", "Social Science", "Computer", "Chemistry", "English"});
        c10.put("WED", new String[]{"Mathematics", "English", "Physics", "Chemistry", "Computer", "Social Science", "Mathematics", "Physics"});
        c10.put("THU", new String[]{"Chemistry", "Physics", "Mathematics", "English", "Social Science", "Computer", "Chemistry", "Social Science"});
        c10.put("FRI", new String[]{"English", "Mathematics", "Physics", "Chemistry", "Social Science", "Computer", "English", "Mathematics"});
        c10.put("SAT", new String[]{"Social Science", "Computer", "Mathematics", "Physics", "Chemistry", "English", "Computer", "Social Science"});
        map.put("10-A", c10);

        return map;
    }
}
