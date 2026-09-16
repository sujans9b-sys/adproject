package com.examly.springapp.config;

import com.examly.springapp.enums.AttendanceStatus;
import com.examly.springapp.enums.CapturedBy;
import com.examly.springapp.enums.DeviceStatus;
import com.examly.springapp.enums.DeviceType;
import com.examly.springapp.enums.LeaveStatus;
import com.examly.springapp.enums.LeaveType;
import com.examly.springapp.enums.Role;
import com.examly.springapp.model.Attendance;
import com.examly.springapp.model.BiometricDevice;
import com.examly.springapp.model.LeaveApplication;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.AttendanceRepository;
import com.examly.springapp.repository.BiometricDeviceRepository;
import com.examly.springapp.repository.LeaveApplicationRepository;
import com.examly.springapp.repository.TimetableRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.service.TimetableService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final TimetableRepository timetableRepository;
    private final BiometricDeviceRepository biometricDeviceRepository;
    private final AttendanceRepository attendanceRepository;
    private final LeaveApplicationRepository leaveApplicationRepository;
    private final com.examly.springapp.repository.HolidayRepository holidayRepository;
    private final PasswordEncoder passwordEncoder;
    private final JdbcTemplate jdbcTemplate;
    private final TimetableService timetableService;

    public DataSeeder(UserRepository userRepository,
                      TimetableRepository timetableRepository,
                      BiometricDeviceRepository biometricDeviceRepository,
                      AttendanceRepository attendanceRepository,
                      LeaveApplicationRepository leaveApplicationRepository,
                      com.examly.springapp.repository.HolidayRepository holidayRepository,
                      PasswordEncoder passwordEncoder,
                      JdbcTemplate jdbcTemplate,
                      TimetableService timetableService) {
        this.userRepository = userRepository;
        this.timetableRepository = timetableRepository;
        this.biometricDeviceRepository = biometricDeviceRepository;
        this.attendanceRepository = attendanceRepository;
        this.leaveApplicationRepository = leaveApplicationRepository;
        this.holidayRepository = holidayRepository;
        this.passwordEncoder = passwordEncoder;
        this.jdbcTemplate = jdbcTemplate;
        this.timetableService = timetableService;
    }

    @Override
    public void run(String... args) {
        // Drop legacy indexes and obsolete columns from previous database schema iterations
        try {
            jdbcTemplate.execute("ALTER TABLE timetable DROP INDEX UK6225ve41aqdal4dvdnj17f91b");
        } catch (Exception e) {
            logger.debug("Legacy index drop skipped: {}", e.getMessage());
        }
        try {
            jdbcTemplate.execute("ALTER TABLE timetable DROP COLUMN day_of_week");
        } catch (Exception e) {
            logger.debug("Legacy column day_of_week drop skipped: {}", e.getMessage());
        }
        try {
            jdbcTemplate.execute("ALTER TABLE timetable DROP COLUMN period_number");
        } catch (Exception e) {
            logger.debug("Legacy column period_number drop skipped: {}", e.getMessage());
        }
        try {
            jdbcTemplate.execute("ALTER TABLE attendance DROP COLUMN date");
        } catch (Exception e) {
            logger.debug("Legacy column date drop skipped: {}", e.getMessage());
        }
        try {
            jdbcTemplate.execute("ALTER TABLE holidays DROP COLUMN title");
        } catch (Exception e) {
            logger.debug("Legacy column title drop skipped: {}", e.getMessage());
        }

        String commonPassword = passwordEncoder.encode("password123");

        // 1. Seed Core Administrative System Accounts
        if (userRepository.findByEmail("admin@school.com").isEmpty()) {
            userRepository.save(User.builder()
                    .name("School Admin")
                    .email("admin@school.com")
                    .phone("9876543210")
                    .password(commonPassword)
                    .role(Role.ADMIN)
                    .biometricDeviceId("MAIN-GATE-BIO-01")
                    .createdAt(LocalDateTime.now())
                    .build());
        }

        if (userRepository.findByEmail("principal@school.com").isEmpty()) {
            userRepository.save(User.builder()
                    .name("School Principal")
                    .email("principal@school.com")
                    .phone("9876543200")
                    .password(commonPassword)
                    .role(Role.PRINCIPAL)
                    .biometricDeviceId("MAIN-GATE-BIO-01")
                    .createdAt(LocalDateTime.now())
                    .build());
        }

        // 1b. Seed Parent Portal Accounts
        if (userRepository.findByEmail("parent@school.com").isEmpty()) {
            userRepository.save(User.builder()
                    .name("Ramesh Kumar (Parent)")
                    .email("parent@school.com")
                    .phone("9876543300")
                    .password(commonPassword)
                    .role(Role.PARENT)
                    .gradeBand("1-A,5-A")
                    .createdAt(LocalDateTime.now())
                    .build());
        }
        if (userRepository.findByEmail("parent.aarav@school.com").isEmpty()) {
            userRepository.save(User.builder()
                    .name("Ramesh Kumar (Father of Aarav)")
                    .email("parent.aarav@school.com")
                    .phone("9876543301")
                    .password(commonPassword)
                    .role(Role.PARENT)
                    .gradeBand("1-A")
                    .createdAt(LocalDateTime.now())
                    .build());
        }
        if (userRepository.findByEmail("parent.abhay@school.com").isEmpty()) {
            userRepository.save(User.builder()
                    .name("Vijay Kumar (Father of Abhay)")
                    .email("parent.abhay@school.com")
                    .phone("9876543302")
                    .password(commonPassword)
                    .role(Role.PARENT)
                    .gradeBand("5-A")
                    .createdAt(LocalDateTime.now())
                    .build());
        }

        // 2. Seed Faculty Subject Teachers across all 10 Grade Sections (Classes 1-A to 10-A)
        Map<String, List<String[]>> classTeacherSpecs = new LinkedHashMap<>();

        classTeacherSpecs.put("1-A", List.of(
            new String[]{"Anitha", "anitha.c1@school.com", "English"},
            new String[]{"Kumar", "kumar.c1@school.com", "Mathematics"},
            new String[]{"Priya", "priya.c1@school.com", "Science"},
            new String[]{"Ravi", "ravi.c1@school.com", "Social Studies"},
            new String[]{"Meena", "meena.c1@school.com", "Computer"},
            new String[]{"Suresh", "suresh.c1@school.com", "Tamil"}
        ));

        classTeacherSpecs.put("2-A", List.of(
            new String[]{"Divya", "divya.c2@school.com", "English"},
            new String[]{"Rajesh", "rajesh.c2@school.com", "Mathematics"},
            new String[]{"Kavitha", "kavitha.c2@school.com", "Science"},
            new String[]{"Aravind", "aravind.c2@school.com", "Social Studies"},
            new String[]{"Deepa", "deepa.c2@school.com", "Computer"},
            new String[]{"Vignesh", "vignesh.c2@school.com", "Tamil"}
        ));

        classTeacherSpecs.put("3-A", List.of(
            new String[]{"Lakshmi", "lakshmi.c3@school.com", "English"},
            new String[]{"Prakash", "prakash.c3@school.com", "Mathematics"},
            new String[]{"Swetha", "swetha.c3@school.com", "Science"},
            new String[]{"Manoj", "manoj.c3@school.com", "Social Studies"},
            new String[]{"Rekha", "rekha.c3@school.com", "Computer"},
            new String[]{"Senthil", "senthil.c3@school.com", "Tamil"}
        ));

        classTeacherSpecs.put("4-A", List.of(
            new String[]{"Nandhini", "nandhini.c4@school.com", "English"},
            new String[]{"Siva", "siva.c4@school.com", "Mathematics"},
            new String[]{"Geetha", "geetha.c4@school.com", "Science"},
            new String[]{"Ramesh", "ramesh.c4@school.com", "Social Studies"},
            new String[]{"Keerthana", "keerthana.c4@school.com", "Computer"},
            new String[]{"Balaji", "balaji.c4@school.com", "Tamil"},
            new String[]{"Uma", "uma.c4@school.com", "GK"},
            new String[]{"Vinoth", "vinoth.c4@school.com", "Hindi"}
        ));

        classTeacherSpecs.put("5-A", List.of(
            new String[]{"Revathi", "revathi.c5@school.com", "English"},
            new String[]{"Suresh", "suresh.c5@school.com", "Mathematics"},
            new String[]{"Priyanka", "priyanka.c5@school.com", "Science"},
            new String[]{"Ganesh", "ganesh.c5@school.com", "Social Studies"},
            new String[]{"Divya", "divya.c5@school.com", "Computer"},
            new String[]{"Murali", "murali.c5@school.com", "Tamil"},
            new String[]{"Swaminathan", "swaminathan.c5@school.com", "GK"},
            new String[]{"Riya", "riya.c5@school.com", "Hindi"}
        ));

        classTeacherSpecs.put("6-A", List.of(
            new String[]{"Meena", "meena.c6@school.com", "English"},
            new String[]{"Arjun", "arjun.c6@school.com", "Mathematics"},
            new String[]{"Kavitha", "kavitha.c6@school.com", "Science"},
            new String[]{"Raghav", "raghav.c6@school.com", "Social Studies"},
            new String[]{"Deepa", "deepa.c6@school.com", "Computer"},
            new String[]{"Sangeetha", "sangeetha.c6@school.com", "Tamil"},
            new String[]{"Karthik", "karthik.c6@school.com", "GK"},
            new String[]{"Pooja", "pooja.c6@school.com", "Hindi"}
        ));

        classTeacherSpecs.put("7-A", List.of(
            new String[]{"Anjali", "anjali.c7@school.com", "English"},
            new String[]{"Ramesh", "ramesh.c7@school.com", "Mathematics"},
            new String[]{"Shalini", "shalini.c7@school.com", "Science"},
            new String[]{"Vimal", "vimal.c7@school.com", "Social Studies"},
            new String[]{"Priya", "priya.c7@school.com", "Computer"},
            new String[]{"Senthil", "senthil.c7@school.com", "Tamil"},
            new String[]{"Radha", "radha.c7@school.com", "GK"},
            new String[]{"Naveen", "naveen.c7@school.com", "Hindi"}
        ));

        classTeacherSpecs.put("8-A", List.of(
            new String[]{"Swetha", "swetha.c8@school.com", "English"},
            new String[]{"Kumar", "kumar.c8@school.com", "Mathematics"},
            new String[]{"Anand", "anand.c8@school.com", "Physics"},
            new String[]{"Priya", "priya.c8@school.com", "Chemistry"},
            new String[]{"Ravi", "ravi.c8@school.com", "Social Science"},
            new String[]{"Meena", "meena.c8@school.com", "Computer"}
        ));

        classTeacherSpecs.put("9-A", List.of(
            new String[]{"Lakshmi", "lakshmi.c9@school.com", "English"},
            new String[]{"Suresh", "suresh.c9@school.com", "Mathematics"},
            new String[]{"Divya", "divya.c9@school.com", "Physics"},
            new String[]{"Ramesh", "ramesh.c9@school.com", "Chemistry"},
            new String[]{"Kavitha", "kavitha.c9@school.com", "Social Science"},
            new String[]{"Prakash", "prakash.c9@school.com", "Computer"}
        ));

        classTeacherSpecs.put("10-A", List.of(
            new String[]{"Nandhini", "nandhini.c10@school.com", "English"},
            new String[]{"Aravind", "aravind.c10@school.com", "Mathematics"},
            new String[]{"Geetha", "geetha.c10@school.com", "Physics"},
            new String[]{"Manoj", "manoj.c10@school.com", "Chemistry"},
            new String[]{"Deepa", "deepa.c10@school.com", "Social Science"},
            new String[]{"Vinoth", "vinoth.c10@school.com", "Computer"}
        ));

        for (Map.Entry<String, List<String[]>> entry : classTeacherSpecs.entrySet()) {
            String classSec = entry.getKey();
            int idx = 1;
            for (String[] spec : entry.getValue()) {
                String name = spec[0];
                String email = spec[1];
                String subject = spec[2];
                final int curIdx = idx;

                User teacher = userRepository.findByEmail(email).orElseGet(() -> userRepository.save(User.builder()
                        .name(name + " (" + subject + ")")
                        .email(email)
                        .phone("9876543" + String.format("%03d", curIdx))
                        .password(commonPassword)
                        .role(curIdx == 1 ? Role.CLASS_TEACHER : Role.TEACHER)
                        .admissionOrEmployeeNo("EMP-" + classSec.replace("-", "") + "-" + curIdx)
                        .subject(subject)
                        .gradeBand(classSec)
                        .biometricDeviceId("MAIN-GATE-BIO-01")
                        .createdAt(LocalDateTime.now())
                        .build()));
                teacher.setBiometricDeviceId("MAIN-GATE-BIO-01");
                userRepository.save(teacher);
                idx++;
            }
        }

        // Standard fallback teacher accounts
        if (userRepository.findByEmail("teacher@school.com").isEmpty()) {
            userRepository.save(User.builder().name("Johnathan Miller").email("teacher@school.com").phone("9876543201").password(commonPassword).role(Role.TEACHER).subject("Mathematics").biometricDeviceId("MAIN-GATE-BIO-01").build());
        }

        // Rename any legacy placeholder teacher names to distinguished professional educator names
        Map<String, String> realisticTeacherNames = Map.ofEntries(
            Map.entry("teacher1@school.com", "Dr. Aakash Sharma"),
            Map.entry("teacher2@school.com", "Deepika Nair"),
            Map.entry("teacher3@school.com", "Girish Menon"),
            Map.entry("teacher4@school.com", "Radhika Iyer"),
            Map.entry("teacher5@school.com", "Vikramaditya Rao"),
            Map.entry("teacher6@school.com", "Dr. Sneha Kulkarni"),
            Map.entry("teacher7@school.com", "Harish Chander"),
            Map.entry("teacher8@school.com", "Pooja Krishnan"),
            Map.entry("teacher9@school.com", "Gautam Singhania"),
            Map.entry("teacher10@school.com", "Coach Rajesh Pillai"),
            Map.entry("teacher11@school.com", "Meenakshi Sundaram"),
            Map.entry("teacher12@school.com", "Naveen Venkatesh"),
            Map.entry("teacher@school.com", "Johnathan Miller"),
            Map.entry("classteacher@school.com", "Sarah Jenkins")
        );

        for (Map.Entry<String, String> nameEntry : realisticTeacherNames.entrySet()) {
            userRepository.findByEmail(nameEntry.getKey()).ifPresent(t -> {
                t.setName(nameEntry.getValue());
                userRepository.save(t);
            });
        }

        // Generic safeguard for any other users having "Faculty Teacher" in their name
        List<User> placeholderUsers = userRepository.findAll().stream()
                .filter(u -> u.getName() != null && u.getName().startsWith("Faculty Teacher"))
                .toList();
        String[] fallbackEducatorNames = new String[]{
            "Dr. Sanjay Verma", "Meera Nambiar", "Karthik Subramanian", "Pooja Deshmukh",
            "Arvind Swamy", "Vidya Balan", "Rohan Mehra", "Ananya Sen"
        };
        int fIdx = 0;
        for (User u : placeholderUsers) {
            u.setName(fallbackEducatorNames[fIdx % fallbackEducatorNames.length]);
            userRepository.save(u);
            fIdx++;
        }

        // 4. Seed All 100 Enrolled Students (Class 1 to Class 10)
        Map<String, List<String[]>> classStudentSpecs = new LinkedHashMap<>();

        classStudentSpecs.put("1-A", List.of(
            new String[]{"1-01", "Aarav Kumar", "aarav.kumar01@gmail.com"},
            new String[]{"1-02", "Adhithya Raj", "adhithya.raj01@gmail.com"},
            new String[]{"1-03", "Arjun Kumar", "arjun.kumar01@gmail.com"},
            new String[]{"1-04", "Dhruv Sharma", "dhruv.sharma01@gmail.com"},
            new String[]{"1-05", "Harish Kumar", "harish.kumar01@gmail.com"},
            new String[]{"1-06", "Kavin Raj", "kavin.raj01@gmail.com"},
            new String[]{"1-07", "Lohith Kumar", "lohith.kumar01@gmail.com"},
            new String[]{"1-08", "Nithin Raj", "nithin.raj01@gmail.com"},
            new String[]{"1-09", "Rohan Kumar", "rohan.kumar01@gmail.com"},
            new String[]{"1-10", "Yashwanth Raj", "yashwanth.raj01@gmail.com"}
        ));

        classStudentSpecs.put("2-A", List.of(
            new String[]{"2-01", "Adarsh Kumar", "adarsh.kumar02@gmail.com"},
            new String[]{"2-02", "Bharath Raj", "bharath.raj02@gmail.com"},
            new String[]{"2-03", "Charan Kumar", "charan.kumar02@gmail.com"},
            new String[]{"2-04", "Dinesh Raj", "dinesh.raj02@gmail.com"},
            new String[]{"2-05", "Gokul Kumar", "gokul.kumar02@gmail.com"},
            new String[]{"2-06", "Hemanth Raj", "hemanth.raj02@gmail.com"},
            new String[]{"2-07", "Kishore Kumar", "kishore.kumar02@gmail.com"},
            new String[]{"2-08", "Manoj Raj", "manoj.raj02@gmail.com"},
            new String[]{"2-09", "Pranav Kumar", "pranav.kumar02@gmail.com"},
            new String[]{"2-10", "Surya Raj", "surya.raj02@gmail.com"}
        ));

        classStudentSpecs.put("3-A", List.of(
            new String[]{"3-01", "Abhinav Kumar", "abhinav.kumar03@gmail.com"},
            new String[]{"3-02", "Akash Raj", "akash.raj03@gmail.com"},
            new String[]{"3-03", "Ashwin Kumar", "ashwin.kumar03@gmail.com"},
            new String[]{"3-04", "Bala Murugan", "bala.murugan03@gmail.com"},
            new String[]{"3-05", "Dhanush Raj", "dhanush.raj03@gmail.com"},
            new String[]{"3-06", "Gowtham Kumar", "gowtham.kumar03@gmail.com"},
            new String[]{"3-07", "Jai Kumar", "jai.kumar03@gmail.com"},
            new String[]{"3-08", "Karthik Raj", "karthik.raj03@gmail.com"},
            new String[]{"3-09", "Lokesh Kumar", "lokesh.kumar03@gmail.com"},
            new String[]{"3-10", "Naveen Raj", "naveen.raj03@gmail.com"}
        ));

        classStudentSpecs.put("4-A", List.of(
            new String[]{"4-01", "Aadhav Kumar", "aadhav.kumar04@gmail.com"},
            new String[]{"4-02", "Ajay Raj", "ajay.raj04@gmail.com"},
            new String[]{"4-03", "Akhil Kumar", "akhil.kumar04@gmail.com"},
            new String[]{"4-04", "Anand Raj", "anand.raj04@gmail.com"},
            new String[]{"4-05", "Ashok Kumar", "ashok.kumar04@gmail.com"},
            new String[]{"4-06", "Bharath Kumar", "bharath.kumar04@gmail.com"},
            new String[]{"4-07", "Chandru Raj", "chandru.raj04@gmail.com"},
            new String[]{"4-08", "Darshan Kumar", "darshan.kumar04@gmail.com"},
            new String[]{"4-09", "Ezhil Raj", "ezhil.raj04@gmail.com"},
            new String[]{"4-10", "Gautham Kumar", "gautham.kumar04@gmail.com"}
        ));

        classStudentSpecs.put("5-A", List.of(
            new String[]{"5-01", "Abhay Kumar", "abhay.kumar05@gmail.com"},
            new String[]{"5-02", "Adithya Raj", "adithya.raj05@gmail.com"},
            new String[]{"5-03", "Ajith Kumar", "ajith.kumar05@gmail.com"},
            new String[]{"5-04", "Aravind Raj", "aravind.raj05@gmail.com"},
            new String[]{"5-05", "Ashwin Raj", "ashwin.raj05@gmail.com"},
            new String[]{"5-06", "Deepak Kumar", "deepak.kumar05@gmail.com"},
            new String[]{"5-07", "Dheeraj Raj", "dheeraj.raj05@gmail.com"},
            new String[]{"5-08", "Hari Kumar", "hari.kumar05@gmail.com"},
            new String[]{"5-09", "Keshav Raj", "keshav.raj05@gmail.com"},
            new String[]{"5-10", "Madhan Kumar", "madhan.kumar05@gmail.com"}
        ));

        classStudentSpecs.put("6-A", List.of(
            new String[]{"6-01", "Abhishek Kumar", "abhishek.kumar06@gmail.com"},
            new String[]{"6-02", "Akshay Raj", "akshay.raj06@gmail.com"},
            new String[]{"6-03", "Anand Kumar", "anand.kumar06@gmail.com"},
            new String[]{"6-04", "Ashwin Kumar", "ashwin.kumar06@gmail.com"},
            new String[]{"6-05", "Bharath Raj", "bharath.raj06@gmail.com"},
            new String[]{"6-06", "Dinesh Kumar", "dinesh.kumar06@gmail.com"},
            new String[]{"6-07", "Gokul Raj", "gokul.raj06@gmail.com"},
            new String[]{"6-08", "Hariharan Kumar", "hariharan.kumar06@gmail.com"},
            new String[]{"6-09", "Kavin Kumar", "kavin.kumar06@gmail.com"},
            new String[]{"6-10", "Pradeep Raj", "pradeep.raj06@gmail.com"}
        ));

        classStudentSpecs.put("7-A", List.of(
            new String[]{"7-01", "Adarsh Raj", "adarsh.raj07@gmail.com"},
            new String[]{"7-02", "Ajay Kumar", "ajay.kumar07@gmail.com"},
            new String[]{"7-03", "Arun Raj", "arun.raj07@gmail.com"},
            new String[]{"7-04", "Balaji Kumar", "balaji.kumar07@gmail.com"},
            new String[]{"7-05", "Bharath Kumar", "bharath.kumar07@gmail.com"},
            new String[]{"7-06", "Dhanush Kumar", "dhanush.kumar07@gmail.com"},
            new String[]{"7-07", "Harish Raj", "harish.raj07@gmail.com"},
            new String[]{"7-08", "Jeevan Kumar", "jeevan.kumar07@gmail.com"},
            new String[]{"7-09", "Karthi Raj", "karthi.raj07@gmail.com"},
            new String[]{"7-10", "Mohan Kumar", "mohan.kumar07@gmail.com"}
        ));

        classStudentSpecs.put("8-A", List.of(
            new String[]{"8-01", "Aarav Raj", "aarav.raj08@gmail.com"},
            new String[]{"8-02", "Abhinav Kumar", "abhinav.kumar08@gmail.com"},
            new String[]{"8-03", "Akash Kumar", "akash.kumar08@gmail.com"},
            new String[]{"8-04", "Arjun Raj", "arjun.raj08@gmail.com"},
            new String[]{"8-05", "Ashok Raj", "ashok.raj08@gmail.com"},
            new String[]{"8-06", "Deepak Raj", "deepak.raj08@gmail.com"},
            new String[]{"8-07", "Gautham Kumar", "gautham.kumar08@gmail.com"},
            new String[]{"8-08", "Lokesh Raj", "lokesh.raj08@gmail.com"},
            new String[]{"8-09", "Nithin Kumar", "nithin.kumar08@gmail.com"},
            new String[]{"8-10", "Rohan Raj", "rohan.raj08@gmail.com"}
        ));

        classStudentSpecs.put("9-A", List.of(
            new String[]{"9-01", "Adithya Kumar", "adithya.kumar09@gmail.com"},
            new String[]{"9-02", "Ajay Raj", "ajay.raj09@gmail.com"},
            new String[]{"9-03", "Akhil Raj", "akhil.raj09@gmail.com"},
            new String[]{"9-04", "Aravind Kumar", "aravind.kumar09@gmail.com"},
            new String[]{"9-05", "Bharath Kumar", "bharath.kumar09@gmail.com"},
            new String[]{"9-06", "Charan Raj", "charan.raj09@gmail.com"},
            new String[]{"9-07", "Dinesh Kumar", "dinesh.kumar09@gmail.com"},
            new String[]{"9-08", "Harish Raj", "harish.raj09@gmail.com"},
            new String[]{"9-09", "Karthik Kumar", "karthik.kumar09@gmail.com"},
            new String[]{"9-10", "Vignesh Raj", "vignesh.raj09@gmail.com"}
        ));

        classStudentSpecs.put("10-A", List.of(
            new String[]{"10-01", "Abhay Raj", "abhay.raj10@gmail.com"},
            new String[]{"10-02", "Adarsh Kumar", "adarsh.kumar10@gmail.com"},
            new String[]{"10-03", "Ashwin Raj", "ashwin.raj10@gmail.com"},
            new String[]{"10-04", "Bala Kumar", "bala.kumar10@gmail.com"},
            new String[]{"10-05", "Dhanush Raj", "dhanush.raj10@gmail.com"},
            new String[]{"10-06", "Gokul Kumar", "gokul.kumar10@gmail.com"},
            new String[]{"10-07", "Hemanth Raj", "hemanth.raj10@gmail.com"},
            new String[]{"10-08", "Kavin Kumar", "kavin.kumar10@gmail.com"},
            new String[]{"10-09", "Pranav Raj", "pranav.raj10@gmail.com"},
            new String[]{"10-10", "Surya Kumar", "surya.kumar10@gmail.com"}
        ));

        int studentPhoneCounter = 1000;
        for (Map.Entry<String, List<String[]>> entry : classStudentSpecs.entrySet()) {
            String classSec = entry.getKey();
            for (String[] stu : entry.getValue()) {
                final String roll = stu[0];
                final String stuName = stu[1];
                final String stuEmail = stu[2];
                studentPhoneCounter++;
                final String phoneStr = "9876" + String.format("%06d", studentPhoneCounter);

                userRepository.findByEmail(stuEmail).ifPresentOrElse(
                    existing -> {
                        existing.setPassword(commonPassword);
                        existing.setRole(Role.STUDENT);
                        existing.setName(stuName);
                        existing.setAdmissionOrEmployeeNo(roll);
                        existing.setGradeBand(classSec);
                        existing.setBiometricDeviceId("MAIN-GATE-BIO-01");
                        userRepository.save(existing);
                    },
                    () -> userRepository.save(User.builder()
                            .name(stuName)
                            .email(stuEmail)
                            .phone(phoneStr)
                            .password(commonPassword)
                            .role(Role.STUDENT)
                            .admissionOrEmployeeNo(roll)
                            .gradeBand(classSec)
                            .biometricDeviceId("MAIN-GATE-BIO-01")
                            .rfidCardId("RFID-" + roll)
                            .createdAt(LocalDateTime.now())
                            .build())
                );

                // Seed Corresponding Parent Account for every enrolled student
                String prefix = stuEmail.split("@")[0].replace(".kumar", "").replace(".raj", "").replace(".murugan", "");
                String parentEmail1 = "parent." + prefix + "@school.com";
                String parentName = stuName.split(" ")[0] + "'s Parent";

                userRepository.findByEmail(parentEmail1).ifPresentOrElse(
                    pExist -> {
                        pExist.setPassword(commonPassword);
                        pExist.setRole(Role.PARENT);
                        pExist.setName(parentName);
                        pExist.setGradeBand(classSec);
                        userRepository.save(pExist);
                    },
                    () -> userRepository.save(User.builder()
                            .name(parentName)
                            .email(parentEmail1)
                            .phone(phoneStr)
                            .password(commonPassword)
                            .role(Role.PARENT)
                            .gradeBand(classSec)
                            .createdAt(LocalDateTime.now())
                            .build())
                );
            }
        }

        // Remove legacy dummy test accounts student1@school.com to student10@school.com
        for (int g = 1; g <= 10; g++) {
            String dummyEmail = "student" + g + "@school.com";
            userRepository.findByEmail(dummyEmail).ifPresent(userRepository::delete);
        }

        // 5. Timetable Generation is triggered on demand by Admin clicking "Run Timetable Generator"

        // 6. Seed Common School Main Entrance Biometric Device (Shared for all Students & Teachers)
        try {
            biometricDeviceRepository.deleteAll();
            BiometricDevice mainGateDevice = BiometricDevice.builder()
                    .deviceName("School Main Entrance Biometric Terminal")
                    .location("School Main Entrance")
                    .deviceType(DeviceType.FINGERPRINT)
                    .lastSync(LocalDateTime.now())
                    .batteryLevel(99)
                    .status(DeviceStatus.ONLINE)
                    .build();
            biometricDeviceRepository.save(mainGateDevice);
        } catch (Exception e) {
            logger.warn("Biometric device seeding notice: {}", e.getMessage());
        }

        // 7. Seed Past 35 Days Historical Attendance Logs for ALL 100 Enrolled Students
        try {
            if (attendanceRepository.count() == 0) {
                List<User> allStudents = userRepository.findByRole(Role.STUDENT);
                List<User> classTeachers = userRepository.findByRole(Role.CLASS_TEACHER);
                User defaultTeacher = classTeachers.isEmpty() ? null : classTeachers.get(0);
                List<Attendance> attendanceBatch = new ArrayList<>();
                LocalDate startDate = LocalDate.now().minusDays(35);
                LocalDate endDate = LocalDate.now();

                for (User student : allStudents) {
                    int studentSeed = (student.getId() != null) ? student.getId().intValue() : 1;
                    LocalDate cur = startDate;
                    int dayCounter = 0;

                    while (!cur.isAfter(endDate)) {
                        if (cur.getDayOfWeek() != DayOfWeek.SUNDAY) {
                            dayCounter++;
                            AttendanceStatus status;
                            CapturedBy method = CapturedBy.BIOMETRIC;
                            String reason = null;

                            // Seed realistic distribution: ~92% present, some absent/excused
                            if (studentSeed % 14 == 0 && dayCounter % 4 == 0) {
                                status = AttendanceStatus.ABSENT;
                            } else if (dayCounter % 21 == 0) {
                                status = AttendanceStatus.EXCUSED;
                                reason = "Approved Medical Leave";
                            } else if ((studentSeed + dayCounter) % 19 == 0) {
                                status = AttendanceStatus.ABSENT;
                            } else {
                                status = AttendanceStatus.PRESENT;
                            }

                            attendanceBatch.add(Attendance.builder()
                                    .student(student)
                                    .date(cur)
                                    .status(status)
                                    .capturedBy(method)
                                    .recordedBy(defaultTeacher)
                                    .modificationReason(reason)
                                    .build());
                        }
                        cur = cur.plusDays(1);
                    }
                }
                attendanceRepository.saveAll(attendanceBatch);
                logger.info("Successfully seeded {} attendance log entries for {} students", attendanceBatch.size(), allStudents.size());
            }

            // Seed Historical Daily Biometric Attendance for ALL 64 Faculty Teachers
            List<User> allTeachers = userRepository.findByRoleIn(List.of(Role.TEACHER, Role.CLASS_TEACHER));
            List<Attendance> teacherAttendanceBatch = new ArrayList<>();
            LocalDate tStartDate = LocalDate.now().minusDays(35);
            LocalDate tEndDate = LocalDate.now();

            for (User teacher : allTeachers) {
                if (attendanceRepository.findByStudentId(teacher.getId()).isEmpty()) {
                    int teacherSeed = (teacher.getId() != null) ? teacher.getId().intValue() : 1;
                    LocalDate cur = tStartDate;
                    int dayCounter = 0;

                    while (!cur.isAfter(tEndDate)) {
                        if (cur.getDayOfWeek() != DayOfWeek.SUNDAY) {
                            dayCounter++;
                            AttendanceStatus status;
                            CapturedBy method = CapturedBy.BIOMETRIC;
                            String reason = null;

                            // Faculty attendance distribution (~96% presence)
                            if (teacherSeed % 23 == 0 && dayCounter % 15 == 0) {
                                status = AttendanceStatus.ABSENT;
                            } else if (dayCounter % 28 == 0) {
                                status = AttendanceStatus.EXCUSED;
                                reason = "Approved On-Duty / Teacher Training";
                            } else if ((teacherSeed + dayCounter) % 29 == 0) {
                                status = AttendanceStatus.ABSENT;
                            } else {
                                status = AttendanceStatus.PRESENT;
                            }

                            teacherAttendanceBatch.add(Attendance.builder()
                                    .student(teacher)
                                    .date(cur)
                                    .status(status)
                                    .capturedBy(method)
                                    .recordedBy(teacher)
                                    .modificationReason(reason)
                                    .build());
                        }
                        cur = cur.plusDays(1);
                    }
                }
            }
            if (!teacherAttendanceBatch.isEmpty()) {
                attendanceRepository.saveAll(teacherAttendanceBatch);
                logger.info("Successfully seeded {} attendance log entries for {} faculty teachers", teacherAttendanceBatch.size(), allTeachers.size());
            }
        } catch (Exception e) {
            logger.warn("Attendance seeding notice: {}", e.getMessage());
        }

        // 8. Seed Dummy Faculty Leave Applications (Pending & Approved with Substitute Assignments)
        try {
            if (leaveApplicationRepository.count() == 0) {
                List<User> teachers = userRepository.findByRoleIn(List.of(Role.TEACHER, Role.CLASS_TEACHER));
                User principal = userRepository.findByEmail("principal@school.com").orElse(null);

                if (teachers != null && teachers.size() >= 6) {
                    List<LeaveApplication> leaveBatch = new ArrayList<>();

                    // 1. Pending: Anitha (English) - Casual Leave
                    leaveBatch.add(LeaveApplication.builder()
                            .teacher(teachers.get(0))
                            .leaveType(LeaveType.CL)
                            .fromDate(LocalDate.now().plusDays(1))
                            .toDate(LocalDate.now().plusDays(2))
                            .reason("Attending National Education & Curriculum Workshop")
                            .status(LeaveStatus.PENDING)
                            .build());

                    // 2. Pending: Kumar (Mathematics) - Sick Leave
                    leaveBatch.add(LeaveApplication.builder()
                            .teacher(teachers.get(1))
                            .leaveType(LeaveType.SL)
                            .fromDate(LocalDate.now())
                            .toDate(LocalDate.now().plusDays(1))
                            .reason("Seasonal Viral Fever and Medical Rest")
                            .status(LeaveStatus.PENDING)
                            .build());

                    // 3. Pending: Priya (Science) - Privilege Leave
                    leaveBatch.add(LeaveApplication.builder()
                            .teacher(teachers.get(2))
                            .leaveType(LeaveType.PL)
                            .fromDate(LocalDate.now().plusDays(3))
                            .toDate(LocalDate.now().plusDays(5))
                            .reason("Family Wedding Ceremony in hometown")
                            .status(LeaveStatus.PENDING)
                            .build());

                    // 4. Pending: Deepa (Computer) - On Duty
                    leaveBatch.add(LeaveApplication.builder()
                            .teacher(teachers.get(4))
                            .leaveType(LeaveType.ON_DUTY)
                            .fromDate(LocalDate.now().plusDays(2))
                            .toDate(LocalDate.now().plusDays(3))
                            .reason("CBSE In-service ICT & Computer Science Teacher Training")
                            .status(LeaveStatus.PENDING)
                            .build());

                    // 5. Approved: Ravi (Social Studies) - Casual Leave (with Suresh as Substitute)
                    leaveBatch.add(LeaveApplication.builder()
                            .teacher(teachers.get(3))
                            .leaveType(LeaveType.CL)
                            .fromDate(LocalDate.now().minusDays(3))
                            .toDate(LocalDate.now().minusDays(2))
                            .reason("Personal Urgent Domestic Affairs")
                            .status(LeaveStatus.APPROVED)
                            .approvedBy(principal)
                            .substituteTeacher(teachers.get(5))
                            .build());

                    // 6. Approved: Suresh (Tamil) - Sick Leave (with Anitha as Substitute)
                    leaveBatch.add(LeaveApplication.builder()
                            .teacher(teachers.get(5))
                            .leaveType(LeaveType.SL)
                            .fromDate(LocalDate.now().minusDays(6))
                            .toDate(LocalDate.now().minusDays(5))
                            .reason("Doctor Consultation & Routine Health Checkup")
                            .status(LeaveStatus.APPROVED)
                            .approvedBy(principal)
                            .substituteTeacher(teachers.get(0))
                            .build());

                    leaveApplicationRepository.saveAll(leaveBatch);
                    logger.info("Successfully seeded {} dummy faculty leave applications", leaveBatch.size());
                }
            }
        } catch (Exception e) {
            logger.warn("Leave applications seeding notice: {}", e.getMessage());
        }

        // 9. Seed Official Academic Calendar & Gazetted Holidays
        try {
            if (holidayRepository.count() == 0) {
                List<com.examly.springapp.model.Holiday> holidays = List.of(
                    new com.examly.springapp.model.Holiday(null, "Independence Day", LocalDate.of(2026, 8, 15), "National Holiday Celebration", true),
                    new com.examly.springapp.model.Holiday(null, "Teacher's Day", LocalDate.of(2026, 9, 5), "Dr. Radhakrishnan Birth Anniversary", false),
                    new com.examly.springapp.model.Holiday(null, "Ganesh Chaturthi", LocalDate.of(2026, 9, 18), "Festival Gazetted Holiday", false),
                    new com.examly.springapp.model.Holiday(null, "Gandhi Jayanti", LocalDate.of(2026, 10, 2), "Mahatma Gandhi Birth Anniversary", true),
                    new com.examly.springapp.model.Holiday(null, "Vijaya Dashami (Dussehra)", LocalDate.of(2026, 10, 20), "Navaratri & Dussehra Break", false),
                    new com.examly.springapp.model.Holiday(null, "Deepavali (Diwali)", LocalDate.of(2026, 11, 8), "Festival of Lights Annual Holiday", false),
                    new com.examly.springapp.model.Holiday(null, "Christmas Day", LocalDate.of(2026, 12, 25), "Winter Festival Gazetted Holiday", true),
                    new com.examly.springapp.model.Holiday(null, "New Year's Day", LocalDate.of(2027, 1, 1), "Annual New Year Holiday", false),
                    new com.examly.springapp.model.Holiday(null, "Pongal / Makar Sankranti", LocalDate.of(2027, 1, 14), "State Harvest Festival Break", false),
                    new com.examly.springapp.model.Holiday(null, "Republic Day", LocalDate.of(2027, 1, 26), "Constitution of India National Holiday", true)
                );
                holidayRepository.saveAll(holidays);
                logger.info("Successfully seeded {} official academic gazetted holidays", holidays.size());
            }
        } catch (Exception e) {
            logger.warn("Holiday seeding notice: {}", e.getMessage());
        }
    }
}
