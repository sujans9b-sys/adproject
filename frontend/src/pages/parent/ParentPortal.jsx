import React, { useState, useEffect, useMemo } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Send, 
  FileText, 
  Download, 
  MessageSquare, 
  Bell, 
  HeartHandshake, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  X, 
  GraduationCap, 
  PhoneCall, 
  Mail, 
  Building, 
  Award, 
  CalendarDays,
  Fingerprint,
  Search,
  ShieldCheck,
  UserCheck
} from 'lucide-react';

// Master Dataset of All 100 Parents across Classes 1 to 10
const ALL_PARENTS_DATA = [
  // Class 1-A (Class Teacher: Mrs. Anitha - English)
  { id: 101, childName: 'Aarav Kumar', rollNo: '1-01', gradeBand: '1-A', parentName: 'Ramesh Kumar', parentEmail: 'parent.aarav01@school.com', parentPhone: '9876001001', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 102, childName: 'Adhithya Raj', rollNo: '1-02', gradeBand: '1-A', parentName: 'Rajendran S', parentEmail: 'parent.adhithya01@school.com', parentPhone: '9876001002', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 103, childName: 'Arjun Kumar', rollNo: '1-03', gradeBand: '1-A', parentName: 'Suresh Kumar', parentEmail: 'parent.arjun01@school.com', parentPhone: '9876001003', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 104, childName: 'Dinesh Kumar', rollNo: '1-04', gradeBand: '1-A', parentName: 'Karthikeyan D', parentEmail: 'parent.dinesh01@school.com', parentPhone: '9876001004', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 105, childName: 'Gautham Raj', rollNo: '1-05', gradeBand: '1-A', parentName: 'Venkatesh R', parentEmail: 'parent.gautham01@school.com', parentPhone: '9876001005', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 106, childName: 'Karthik Kumar', rollNo: '1-06', gradeBand: '1-A', parentName: 'Murugan K', parentEmail: 'parent.karthik01@school.com', parentPhone: '9876001006', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 107, childName: 'Manoj Kumar', rollNo: '1-07', gradeBand: '1-A', parentName: 'Selvam M', parentEmail: 'parent.manoj01@school.com', parentPhone: '9876001007', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 108, childName: 'Naveen Kumar', rollNo: '1-08', gradeBand: '1-A', parentName: 'Nagarajan N', parentEmail: 'parent.naveen01@school.com', parentPhone: '9876001008', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 109, childName: 'Rohan Kumar', rollNo: '1-09', gradeBand: '1-A', parentName: 'Prakash R', parentEmail: 'parent.rohan01@school.com', parentPhone: '9876001009', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 110, childName: 'Yashwanth Raj', rollNo: '1-10', gradeBand: '1-A', parentName: 'Senthil Nathan', parentEmail: 'parent.yashwanth01@school.com', parentPhone: '9876001010', classTeacher: 'Mrs. Anitha (English)', classTeacherEmail: 'anitha.c1@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },

  // Class 2-A (Class Teacher: Mrs. Divya - English)
  { id: 201, childName: 'Adarsh Kumar', rollNo: '2-01', gradeBand: '2-A', parentName: 'Sridhar K', parentEmail: 'parent.adarsh02@school.com', parentPhone: '9876002001', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 202, childName: 'Bharath Raj', rollNo: '2-02', gradeBand: '2-A', parentName: 'Rajaram B', parentEmail: 'parent.bharath02@school.com', parentPhone: '9876002002', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 203, childName: 'Charan Kumar', rollNo: '2-03', gradeBand: '2-A', parentName: 'Chandrasekar C', parentEmail: 'parent.charan02@school.com', parentPhone: '9876002003', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 204, childName: 'Dinesh Raj', rollNo: '2-04', gradeBand: '2-A', parentName: 'Dharmalingam R', parentEmail: 'parent.dinesh02@school.com', parentPhone: '9876002004', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 67.7, totalDays: 31, presentDays: 21, absentDays: 10, isShortage: true },
  { id: 205, childName: 'Gokul Kumar', rollNo: '2-05', gradeBand: '2-A', parentName: 'Ganesan G', parentEmail: 'parent.gokul02@school.com', parentPhone: '9876002005', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 206, childName: 'Hemanth Raj', rollNo: '2-06', gradeBand: '2-A', parentName: 'Hariharan H', parentEmail: 'parent.hemanth02@school.com', parentPhone: '9876002006', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 207, childName: 'Kishore Kumar', rollNo: '2-07', gradeBand: '2-A', parentName: 'Krishnan K', parentEmail: 'parent.kishore02@school.com', parentPhone: '9876002007', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 208, childName: 'Manoj Raj', rollNo: '2-08', gradeBand: '2-A', parentName: 'Manickam M', parentEmail: 'parent.manoj02@school.com', parentPhone: '9876002008', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 209, childName: 'Pranav Kumar', rollNo: '2-09', gradeBand: '2-A', parentName: 'Parthiban P', parentEmail: 'parent.pranav02@school.com', parentPhone: '9876002009', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 210, childName: 'Surya Raj', rollNo: '2-10', gradeBand: '2-A', parentName: 'Sundaram S', parentEmail: 'parent.surya02@school.com', parentPhone: '9876002010', classTeacher: 'Mrs. Divya (English)', classTeacherEmail: 'divya.c2@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },

  // Class 3-A (Class Teacher: Mrs. Lakshmi - English)
  { id: 301, childName: 'Abhinav Kumar', rollNo: '3-01', gradeBand: '3-A', parentName: 'Arul Kumar', parentEmail: 'parent.abhinav03@school.com', parentPhone: '9876003001', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 302, childName: 'Akash Raj', rollNo: '3-02', gradeBand: '3-A', parentName: 'Annamalai R', parentEmail: 'parent.akash03@school.com', parentPhone: '9876003002', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 303, childName: 'Ashwin Kumar', rollNo: '3-03', gradeBand: '3-A', parentName: 'Ayyanar K', parentEmail: 'parent.ashwin03@school.com', parentPhone: '9876003003', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 304, childName: 'Bala Murugan', rollNo: '3-04', gradeBand: '3-A', parentName: 'Balamurugan B', parentEmail: 'parent.balamurugan03@school.com', parentPhone: '9876003004', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 305, childName: 'Dhanush Raj', rollNo: '3-05', gradeBand: '3-A', parentName: 'Dhandapani R', parentEmail: 'parent.dhanush03@school.com', parentPhone: '9876003005', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 306, childName: 'Gowtham Kumar', rollNo: '3-06', gradeBand: '3-A', parentName: 'Govindaraj K', parentEmail: 'parent.gowtham03@school.com', parentPhone: '9876003006', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 307, childName: 'Jai Kumar', rollNo: '3-07', gradeBand: '3-A', parentName: 'Jayaraman J', parentEmail: 'parent.jai03@school.com', parentPhone: '9876003007', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 308, childName: 'Karthik Raj', rollNo: '3-08', gradeBand: '3-A', parentName: 'Kasi R', parentEmail: 'parent.karthik03@school.com', parentPhone: '9876003008', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 309, childName: 'Lokesh Kumar', rollNo: '3-09', gradeBand: '3-A', parentName: 'Loganathan L', parentEmail: 'parent.lokesh03@school.com', parentPhone: '9876003009', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 310, childName: 'Naveen Raj', rollNo: '3-10', gradeBand: '3-A', parentName: 'Natarajan R', parentEmail: 'parent.naveen03@school.com', parentPhone: '9876003010', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c3@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },

  // Class 4-A (Class Teacher: Mrs. Nandhini - English)
  { id: 401, childName: 'Aadhav Kumar', rollNo: '4-01', gradeBand: '4-A', parentName: 'Adinarayanan A', parentEmail: 'parent.aadhav04@school.com', parentPhone: '9876004001', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 402, childName: 'Ajay Raj', rollNo: '4-02', gradeBand: '4-A', parentName: 'Anbazhagan R', parentEmail: 'parent.ajay04@school.com', parentPhone: '9876004002', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 403, childName: 'Akhil Kumar', rollNo: '4-03', gradeBand: '4-A', parentName: 'Appusamy K', parentEmail: 'parent.akhil04@school.com', parentPhone: '9876004003', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 404, childName: 'Anand Raj', rollNo: '4-04', gradeBand: '4-A', parentName: 'Anandhan A', parentEmail: 'parent.anand04@school.com', parentPhone: '9876004004', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 405, childName: 'Ashok Kumar', rollNo: '4-05', gradeBand: '4-A', parentName: 'Ashokan A', parentEmail: 'parent.ashok04@school.com', parentPhone: '9876004005', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 406, childName: 'Bharath Kumar', rollNo: '4-06', gradeBand: '4-A', parentName: 'Baskaran B', parentEmail: 'parent.bharath04@school.com', parentPhone: '9876004006', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 407, childName: 'Chandru Raj', rollNo: '4-07', gradeBand: '4-A', parentName: 'Chidambaram C', parentEmail: 'parent.chandru04@school.com', parentPhone: '9876004007', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 71.0, totalDays: 31, presentDays: 22, absentDays: 9, isShortage: true },
  { id: 408, childName: 'Darshan Kumar', rollNo: '4-08', gradeBand: '4-A', parentName: 'Damodaran D', parentEmail: 'parent.darshan04@school.com', parentPhone: '9876004008', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 409, childName: 'Ezhil Raj', rollNo: '4-09', gradeBand: '4-A', parentName: 'Ezhilarasan E', parentEmail: 'parent.ezhil04@school.com', parentPhone: '9876004009', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 410, childName: 'Gautham Kumar', rollNo: '4-10', gradeBand: '4-A', parentName: 'Gowrishankar G', parentEmail: 'parent.gautham04@school.com', parentPhone: '9876004010', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c4@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },

  // Class 5-A (Class Teacher: Mrs. Revathi - English)
  { id: 501, childName: 'Abhay Kumar', rollNo: '5-01', gradeBand: '5-A', parentName: 'Vijay Kumar', parentEmail: 'parent.abhay05@school.com', parentPhone: '9876005001', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 502, childName: 'Adithya Raj', rollNo: '5-02', gradeBand: '5-A', parentName: 'Alagappan A', parentEmail: 'parent.adithya05@school.com', parentPhone: '9876005002', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 503, childName: 'Ajith Kumar', rollNo: '5-03', gradeBand: '5-A', parentName: 'Ajithkumar A', parentEmail: 'parent.ajith05@school.com', parentPhone: '9876005003', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 504, childName: 'Aravind Raj', rollNo: '5-04', gradeBand: '5-A', parentName: 'Aravindan A', parentEmail: 'parent.aravind05@school.com', parentPhone: '9876005004', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 505, childName: 'Ashwin Raj', rollNo: '5-05', gradeBand: '5-A', parentName: 'Ashwinprasad A', parentEmail: 'parent.ashwin05@school.com', parentPhone: '9876005005', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 506, childName: 'Deepak Kumar', rollNo: '5-06', gradeBand: '5-A', parentName: 'Deepakchandran D', parentEmail: 'parent.deepak05@school.com', parentPhone: '9876005006', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 507, childName: 'Dheeraj Raj', rollNo: '5-07', gradeBand: '5-A', parentName: 'Dheerajlal D', parentEmail: 'parent.dheeraj05@school.com', parentPhone: '9876005007', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 508, childName: 'Hari Kumar', rollNo: '5-08', gradeBand: '5-A', parentName: 'Harikrishnan H', parentEmail: 'parent.hari05@school.com', parentPhone: '9876005008', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 509, childName: 'Keshav Raj', rollNo: '5-09', gradeBand: '5-A', parentName: 'Keshavan K', parentEmail: 'parent.keshav05@school.com', parentPhone: '9876005009', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 510, childName: 'Madhan Kumar', rollNo: '5-10', gradeBand: '5-A', parentName: 'Madhavan M', parentEmail: 'parent.madhan05@school.com', parentPhone: '9876005010', classTeacher: 'Mrs. Revathi (English)', classTeacherEmail: 'revathi.c5@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },

  // Class 6-A (Class Teacher: Mrs. Meena - English)
  { id: 601, childName: 'Abhishek Kumar', rollNo: '6-01', gradeBand: '6-A', parentName: 'Abhishekan A', parentEmail: 'parent.abhishek06@school.com', parentPhone: '9876006001', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 602, childName: 'Akshay Raj', rollNo: '6-02', gradeBand: '6-A', parentName: 'Akshaykumar A', parentEmail: 'parent.akshay06@school.com', parentPhone: '9876006002', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 603, childName: 'Anand Kumar', rollNo: '6-03', gradeBand: '6-A', parentName: 'Ananthakrishnan A', parentEmail: 'parent.anand06@school.com', parentPhone: '9876006003', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 604, childName: 'Ashwin Kumar', rollNo: '6-04', gradeBand: '6-A', parentName: 'Ashwinkumar A', parentEmail: 'parent.ashwin06@school.com', parentPhone: '9876006004', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 605, childName: 'Bharath Raj', rollNo: '6-05', gradeBand: '6-A', parentName: 'Bharathwaj B', parentEmail: 'parent.bharath06@school.com', parentPhone: '9876006005', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 606, childName: 'Dinesh Kumar', rollNo: '6-06', gradeBand: '6-A', parentName: 'Dineshkarthik D', parentEmail: 'parent.dinesh06@school.com', parentPhone: '9876006006', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 607, childName: 'Gokul Raj', rollNo: '6-07', gradeBand: '6-A', parentName: 'Gokulnath G', parentEmail: 'parent.gokul06@school.com', parentPhone: '9876006007', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 608, childName: 'Hariharan Kumar', rollNo: '6-08', gradeBand: '6-A', parentName: 'Hariharasudan H', parentEmail: 'parent.hariharan06@school.com', parentPhone: '9876006008', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 609, childName: 'Kavin Kumar', rollNo: '6-09', gradeBand: '6-A', parentName: 'Kavinkumar K', parentEmail: 'parent.kavin06@school.com', parentPhone: '9876006009', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 610, childName: 'Pradeep Raj', rollNo: '6-10', gradeBand: '6-A', parentName: 'Pradeepchandran P', parentEmail: 'parent.pradeep06@school.com', parentPhone: '9876006010', classTeacher: 'Mrs. Meena (English)', classTeacherEmail: 'meena.c6@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },

  // Class 7-A (Class Teacher: Mrs. Anjali - English)
  { id: 701, childName: 'Adarsh Raj', rollNo: '7-01', gradeBand: '7-A', parentName: 'Adarshnath A', parentEmail: 'parent.adarsh07@school.com', parentPhone: '9876007001', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 702, childName: 'Ajay Kumar', rollNo: '7-02', gradeBand: '7-A', parentName: 'Ajaykarthik A', parentEmail: 'parent.ajay07@school.com', parentPhone: '9876007002', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 703, childName: 'Arun Raj', rollNo: '7-03', gradeBand: '7-A', parentName: 'Arunprasad A', parentEmail: 'parent.arun07@school.com', parentPhone: '9876007003', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 704, childName: 'Balaji Kumar', rollNo: '7-04', gradeBand: '7-A', parentName: 'Balajiram B', parentEmail: 'parent.balaji07@school.com', parentPhone: '9876007004', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 67.7, totalDays: 31, presentDays: 21, absentDays: 10, isShortage: true },
  { id: 705, childName: 'Bharath Kumar', rollNo: '7-05', gradeBand: '7-A', parentName: 'Bharathram B', parentEmail: 'parent.bharath07@school.com', parentPhone: '9876007005', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 706, childName: 'Dhanush Kumar', rollNo: '7-06', gradeBand: '7-A', parentName: 'Dhanushkodi D', parentEmail: 'parent.dhanush07@school.com', parentPhone: '9876007006', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 707, childName: 'Harish Raj', rollNo: '7-07', gradeBand: '7-A', parentName: 'Harishkumar H', parentEmail: 'parent.harish07@school.com', parentPhone: '9876007007', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 708, childName: 'Jeevan Kumar', rollNo: '7-08', gradeBand: '7-A', parentName: 'Jeevankumar J', parentEmail: 'parent.jeevan07@school.com', parentPhone: '9876007008', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 709, childName: 'Karthi Raj', rollNo: '7-09', gradeBand: '7-A', parentName: 'Karthigeyan K', parentEmail: 'parent.karthi07@school.com', parentPhone: '9876007009', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 710, childName: 'Mohan Kumar', rollNo: '7-10', gradeBand: '7-A', parentName: 'Mohanraj M', parentEmail: 'parent.mohan07@school.com', parentPhone: '9876007010', classTeacher: 'Mrs. Anjali (English)', classTeacherEmail: 'anjali.c7@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },

  // Class 8-A (Class Teacher: Mrs. Swetha - English)
  { id: 801, childName: 'Aarav Raj', rollNo: '8-01', gradeBand: '8-A', parentName: 'Aaravselvam A', parentEmail: 'parent.aarav08@school.com', parentPhone: '9876008001', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 802, childName: 'Abhinav Kumar', rollNo: '8-02', gradeBand: '8-A', parentName: 'Abhinavkumar A', parentEmail: 'parent.abhinav08@school.com', parentPhone: '9876008002', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 803, childName: 'Akash Kumar', rollNo: '8-03', gradeBand: '8-A', parentName: 'Akashchandran A', parentEmail: 'parent.akash08@school.com', parentPhone: '9876008003', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 804, childName: 'Arjun Raj', rollNo: '8-04', gradeBand: '8-A', parentName: 'Arjunselvan A', parentEmail: 'parent.arjun08@school.com', parentPhone: '9876008004', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 805, childName: 'Ashok Raj', rollNo: '8-05', gradeBand: '8-A', parentName: 'Ashoknath A', parentEmail: 'parent.ashok08@school.com', parentPhone: '9876008005', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 806, childName: 'Deepak Raj', rollNo: '8-06', gradeBand: '8-A', parentName: 'Deepakselvan D', parentEmail: 'parent.deepak08@school.com', parentPhone: '9876008006', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 807, childName: 'Gautham Kumar', rollNo: '8-07', gradeBand: '8-A', parentName: 'Gauthamshankar G', parentEmail: 'parent.gautham08@school.com', parentPhone: '9876008007', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 808, childName: 'Lokesh Raj', rollNo: '8-08', gradeBand: '8-A', parentName: 'Lokeshram L', parentEmail: 'parent.lokesh08@school.com', parentPhone: '9876008008', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 809, childName: 'Nithin Kumar', rollNo: '8-09', gradeBand: '8-A', parentName: 'Nithinkumar N', parentEmail: 'parent.nithin08@school.com', parentPhone: '9876008009', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 810, childName: 'Rohan Raj', rollNo: '8-10', gradeBand: '8-A', parentName: 'Rohankrishnan R', parentEmail: 'parent.rohan08@school.com', parentPhone: '9876008010', classTeacher: 'Mrs. Swetha (English)', classTeacherEmail: 'swetha.c8@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },

  // Class 9-A (Class Teacher: Mrs. Lakshmi - English)
  { id: 901, childName: 'Adithya Kumar', rollNo: '9-01', gradeBand: '9-A', parentName: 'Adithyaram A', parentEmail: 'parent.adithya09@school.com', parentPhone: '9876009001', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 902, childName: 'Ajay Raj', rollNo: '9-02', gradeBand: '9-A', parentName: 'Ajayprasad A', parentEmail: 'parent.ajay09@school.com', parentPhone: '9876009002', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 903, childName: 'Akhil Raj', rollNo: '9-03', gradeBand: '9-A', parentName: 'Akhilnath A', parentEmail: 'parent.akhil09@school.com', parentPhone: '9876009003', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 904, childName: 'Aravind Kumar', rollNo: '9-04', gradeBand: '9-A', parentName: 'Aravindkumar A', parentEmail: 'parent.aravind09@school.com', parentPhone: '9876009004', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 905, childName: 'Bharath Kumar', rollNo: '9-05', gradeBand: '9-A', parentName: 'Bharathkumar B', parentEmail: 'parent.bharath09@school.com', parentPhone: '9876009005', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 906, childName: 'Charan Raj', rollNo: '9-06', gradeBand: '9-A', parentName: 'Charanraj C', parentEmail: 'parent.charan09@school.com', parentPhone: '9876009006', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 907, childName: 'Dinesh Kumar', rollNo: '9-07', gradeBand: '9-A', parentName: 'Dineshprasad D', parentEmail: 'parent.dinesh09@school.com', parentPhone: '9876009007', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 908, childName: 'Harish Raj', rollNo: '9-08', gradeBand: '9-A', parentName: 'Harishchandran H', parentEmail: 'parent.harish09@school.com', parentPhone: '9876009008', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 67.7, totalDays: 31, presentDays: 21, absentDays: 10, isShortage: true },
  { id: 909, childName: 'Karthik Kumar', rollNo: '9-09', gradeBand: '9-A', parentName: 'Karthikprasad K', parentEmail: 'parent.karthik09@school.com', parentPhone: '9876009009', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 910, childName: 'Vignesh Raj', rollNo: '9-10', gradeBand: '9-A', parentName: 'Vigneshkumar V', parentEmail: 'parent.vignesh09@school.com', parentPhone: '9876009010', classTeacher: 'Mrs. Lakshmi (English)', classTeacherEmail: 'lakshmi.c9@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },

  // Class 10-A (Class Teacher: Mrs. Nandhini - English)
  { id: 1001, childName: 'Abhay Raj', rollNo: '10-01', gradeBand: '10-A', parentName: 'Abhayselvan A', parentEmail: 'parent.abhay10@school.com', parentPhone: '9876010001', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 1002, childName: 'Adarsh Kumar', rollNo: '10-02', gradeBand: '10-A', parentName: 'Adarshkumar A', parentEmail: 'parent.adarsh10@school.com', parentPhone: '9876010002', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 1003, childName: 'Ashwin Raj', rollNo: '10-03', gradeBand: '10-A', parentName: 'Ashwinraj A', parentEmail: 'parent.ashwin10@school.com', parentPhone: '9876010003', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 1004, childName: 'Bala Kumar', rollNo: '10-04', gradeBand: '10-A', parentName: 'Balakrishnan B', parentEmail: 'parent.bala10@school.com', parentPhone: '9876010004', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 1005, childName: 'Dhanush Raj', rollNo: '10-05', gradeBand: '10-A', parentName: 'Dhanushram D', parentEmail: 'parent.dhanush10@school.com', parentPhone: '9876010005', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 1006, childName: 'Gokul Kumar', rollNo: '10-06', gradeBand: '10-A', parentName: 'Gokulkumar G', parentEmail: 'parent.gokul10@school.com', parentPhone: '9876010006', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 1007, childName: 'Hemanth Raj', rollNo: '10-07', gradeBand: '10-A', parentName: 'Hemanthkumar H', parentEmail: 'parent.hemanth10@school.com', parentPhone: '9876010007', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
  { id: 1008, childName: 'Kavin Kumar', rollNo: '10-08', gradeBand: '10-A', parentName: 'Kavinsundar K', parentEmail: 'parent.kavin10@school.com', parentPhone: '9876010008', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 93.5, totalDays: 31, presentDays: 29, absentDays: 2, isShortage: false },
  { id: 1009, childName: 'Pranav Raj', rollNo: '10-09', gradeBand: '10-A', parentName: 'Pranavkrishnan P', parentEmail: 'parent.pranav10@school.com', parentPhone: '9876010009', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 90.3, totalDays: 31, presentDays: 28, absentDays: 3, isShortage: false },
  { id: 1010, childName: 'Surya Kumar', rollNo: '10-10', gradeBand: '10-A', parentName: 'Suryanarayanan S', parentEmail: 'parent.surya10@school.com', parentPhone: '9876010010', classTeacher: 'Mrs. Nandhini (English)', classTeacherEmail: 'nandhini.c10@school.com', attendancePercentage: 96.8, totalDays: 31, presentDays: 30, absentDays: 1, isShortage: false },
];

const INITIAL_ANNOUNCEMENTS = [
  {
    id: 1,
    title: 'Term-1 Midterm Examination Timetable Released',
    date: '2026-09-02',
    category: 'EXAMINATION',
    content: 'The official schedule for Term-1 Midterm Examinations across Classes 1 to 10 has been published. Parents can review the subject timetable in the calendar tab.',
    urgent: true
  },
  {
    id: 2,
    title: 'Upcoming Parent-Teacher Meeting (PTM)',
    date: '2026-08-30',
    category: 'ACADEMIC',
    content: 'Parent-Teacher Meeting for Term-1 academic review is scheduled for Saturday, 12th September 2026. Please book your 15-minute consultation slot below.',
    urgent: false
  },
  {
    id: 3,
    title: 'Ganesh Chaturthi School Holiday Notice',
    date: '2026-08-25',
    category: 'HOLIDAY',
    content: 'The school will remain closed on Friday, 18th September 2026 on the occasion of Ganesh Chaturthi as per state holiday gazette.',
    urgent: false
  }
];

const ParentPortal = () => {
  const { user, role } = useAuth();
  const isAdminOrPrincipal = ['ADMIN', 'PRINCIPAL'].includes(role);

  // Compute authorized children for the logged-in user
  const authorizedChildren = useMemo(() => {
    if (isAdminOrPrincipal) {
      return ALL_PARENTS_DATA;
    }

    const userEmail = (user?.email || '').toLowerCase().trim();

    // Multi-child parent account (parent@school.com)
    if (userEmail === 'parent@school.com') {
      return ALL_PARENTS_DATA.filter(p => p.id === 101 || p.id === 501); // Aarav Kumar (1-A) and Abhay Kumar (5-A)
    }

    // Direct match by parent email
    const directMatches = ALL_PARENTS_DATA.filter(p => p.parentEmail.toLowerCase() === userEmail);
    if (directMatches.length > 0) {
      return directMatches;
    }

    // Match by prefix in email (e.g. parent.aarav01 -> Aarav Kumar)
    const emailPrefix = userEmail.replace('parent.', '').replace('@school.com', '').toLowerCase();
    const prefixMatches = ALL_PARENTS_DATA.filter(p => {
      const pEmailPrefix = p.parentEmail.replace('parent.', '').replace('@school.com', '').toLowerCase();
      return pEmailPrefix === emailPrefix || 
             p.childName.toLowerCase().replace(/[^a-z]/g, '').includes(emailPrefix);
    });

    if (prefixMatches.length > 0) {
      return prefixMatches;
    }

    return [ALL_PARENTS_DATA[0]];
  }, [user, isAdminOrPrincipal]);

  const [selectedChild, setSelectedChild] = useState(authorizedChildren[0] || ALL_PARENTS_DATA[0]);

  // Synchronize selected child whenever authorized list changes
  useEffect(() => {
    if (authorizedChildren.length > 0) {
      const isAlreadyInList = authorizedChildren.some(c => c.id === selectedChild.id);
      if (!isAlreadyInList) {
        setSelectedChild(authorizedChildren[0]);
      }
    }
  }, [authorizedChildren]);

  // Default active tab: 'directory' for Admin/Principal, 'attendance' for Parents
  const [activeTab, setActiveTab] = useState(isAdminOrPrincipal ? 'directory' : 'attendance');

  // Directory Filters (For Admin/Principal)
  const [searchDirectory, setSearchDirectory] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');

  // Calendar State
  const [currentMonth, setCurrentMonth] = useState('2026-09');
  const [selectedDayDetail, setSelectedDayDetail] = useState(null);

  // PTM Booking State
  const [ptmBookings, setPtmBookings] = useState([
    {
      id: 1,
      childName: selectedChild?.childName || 'Aarav Kumar',
      teacherName: selectedChild?.classTeacher || 'Mrs. Anitha (Class Teacher 1-A)',
      date: '2026-09-12',
      timeSlot: '10:00 AM - 10:15 AM',
      mode: 'In-Person (Room 101)',
      status: 'CONFIRMED'
    }
  ]);
  const [selectedPtmDate, setSelectedPtmDate] = useState('2026-09-12');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:30 AM - 10:45 AM');
  const [selectedMeetingMode, setSelectedMeetingMode] = useState('In-Person (Classroom)');
  const [ptmBookSuccess, setPtmBookSuccess] = useState('');

  // Parent Message Query State
  const [messages, setMessages] = useState([
    {
      id: 1,
      childName: selectedChild?.childName || 'Aarav Kumar',
      subject: 'Clarification regarding Science Project submission',
      sender: 'Parent',
      text: 'Dear Teacher, please let us know the submission deadline for Aarav’s Science plant model project.',
      timestamp: '2026-09-01 14:30',
      reply: 'Hello! The project is due on Friday, 11th September. Aarav is doing great in class!',
      replyTimestamp: '2026-09-02 09:15'
    }
  ]);
  const [newMsgSubject, setNewMsgSubject] = useState('');
  const [newMsgText, setNewMsgText] = useState('');
  const [msgSendSuccess, setMsgSendSuccess] = useState(false);

  // Filtered Parents Directory for Admin/Principal
  const filteredParents = useMemo(() => {
    return ALL_PARENTS_DATA.filter((p) => {
      const matchesSearch =
        p.childName.toLowerCase().includes(searchDirectory.toLowerCase()) ||
        p.parentName.toLowerCase().includes(searchDirectory.toLowerCase()) ||
        p.parentEmail.toLowerCase().includes(searchDirectory.toLowerCase()) ||
        p.rollNo.toLowerCase().includes(searchDirectory.toLowerCase());

      const matchesClass =
        classFilter === 'ALL' ||
        p.gradeBand === classFilter;

      return matchesSearch && matchesClass;
    });
  }, [searchDirectory, classFilter]);

  // Calendar computation
  const calendarDays = useMemo(() => {
    const isAug = currentMonth === '2026-08';
    const totalDaysInMonth = isAug ? 31 : 30;
    const startDayOfWeek = isAug ? 6 : 2;
    const days = [];

    for (let pad = 0; pad < startDayOfWeek; pad++) {
      days.push({ dayNumber: null, isPadding: true });
    }

    for (let d = 1; d <= totalDaysInMonth; d++) {
      const dayOfWeek = (startDayOfWeek + d - 1) % 7;
      const isSunday = dayOfWeek === 0;
      const isSecondFourthSat = dayOfWeek === 6 && (d >= 8 && d <= 14 || d >= 22 && d <= 28);
      const isWeekend = isSunday || isSecondFourthSat;

      let status = 'PRESENT';
      let tapTime = '08:14 AM';
      let reason = 'Biometric attendance captured on time';

      if (isWeekend) {
        status = 'WEEKEND';
        tapTime = '—';
        reason = 'Weekend School Closure';
      } else if (isAug && d === 15) {
        status = 'HOLIDAY';
        tapTime = '—';
        reason = 'Independence Day (National Holiday)';
      } else if (!isAug && d > 3) {
        status = 'UPCOMING';
        tapTime = '—';
        reason = 'Scheduled Academic Session';
      } else if (selectedChild.isShortage && isAug && (d === 4 || d === 11 || d === 18 || d === 25)) {
        status = 'ABSENT';
        tapTime = '—';
        reason = 'Unexcused Absence (Parent SMS Dispatched)';
      } else if (selectedChild.absentDays > 0 && isAug && d === 19) {
        status = 'ABSENT';
        tapTime = '—';
        reason = 'Unexcused Absence (Parent SMS Dispatched)';
      }

      days.push({
        dayNumber: d,
        dateStr: `${currentMonth}-${String(d).padStart(2, '0')}`,
        status,
        tapTime,
        reason,
        isPadding: false
      });
    }

    return days;
  }, [currentMonth, selectedChild]);

  const handleBookPtm = (e) => {
    e.preventDefault();
    const newBooking = {
      id: Date.now(),
      childName: selectedChild.childName,
      teacherName: selectedChild.classTeacher,
      date: selectedPtmDate,
      timeSlot: selectedTimeSlot,
      mode: selectedMeetingMode,
      status: 'CONFIRMED'
    };
    setPtmBookings([newBooking, ...ptmBookings]);
    setPtmBookSuccess(`PTM Slot confirmed with ${selectedChild.classTeacher} on ${selectedPtmDate} at ${selectedTimeSlot}!`);
    setTimeout(() => setPtmBookSuccess(''), 6000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMsgSubject.trim() || !newMsgText.trim()) return;

    const newQuery = {
      id: Date.now(),
      childName: selectedChild.childName,
      subject: newMsgSubject,
      sender: 'Parent',
      text: newMsgText,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      reply: null,
      replyTimestamp: null
    };

    setMessages([newQuery, ...messages]);
    setNewMsgSubject('');
    setNewMsgText('');
    setMsgSendSuccess(true);
    setTimeout(() => setMsgSendSuccess(false), 5000);
  };

  // Build navigation tabs based on user role
  const navTabs = useMemo(() => {
    const tabs = [];
    if (isAdminOrPrincipal) {
      tabs.push({ id: 'directory', label: '👨‍👩‍👧 All Parents Directory & Login IDs', icon: Users });
    }
    tabs.push(
      { id: 'attendance', label: '📅 Attendance Calendar', icon: Calendar },
      { id: 'announcements', label: '📢 School Notices & Alerts', icon: Bell },
      { id: 'ptm', label: '🤝 PTM Slot Booking', icon: HeartHandshake },
      { id: 'messages', label: '💬 Message Class Teacher', icon: MessageSquare },
      { id: 'reportcard', label: '📄 Term Progress Report', icon: FileText }
    );
    return tabs;
  }, [isAdminOrPrincipal]);

  return (
    <div className="animate-fade-in">
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.85rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <HeartHandshake size={28} color="var(--color-primary)" />
            Parent Portal & Engagement Hub
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Welcome, <strong>{user?.name || selectedChild.parentName}</strong> — Student: <strong style={{ color: '#e0e7ff' }}>{selectedChild.childName}</strong> (Class {selectedChild.gradeBand} • Roll: {selectedChild.rollNo})
          </p>
        </div>

        {/* Dynamic Selector / Child Card */}
        {isAdminOrPrincipal ? (
          // Admin / Principal view: Full 100-student select dropdown
          <div className="glass-card" style={{ padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', border: '1px solid rgba(99, 102, 241, 0.4)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
              Select Student:
            </span>
            <select
              className="form-select"
              value={selectedChild.id}
              onChange={(e) => {
                const matched = ALL_PARENTS_DATA.find(p => p.id === parseInt(e.target.value, 10));
                if (matched) {
                  setSelectedChild(matched);
                  setSelectedDayDetail(null);
                }
              }}
              style={{ fontSize: '0.85rem', maxWidth: '240px', padding: '0.4rem 0.6rem' }}
            >
              {ALL_PARENTS_DATA.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.childName} ({p.gradeBand} - {p.parentName})
                </option>
              ))}
            </select>
          </div>
        ) : authorizedChildren.length > 1 ? (
          // Multi-child parent sibling switcher
          <div className="glass-card" style={{ padding: '0.4rem 0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(99, 102, 241, 0.4)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', paddingLeft: '0.4rem' }}>
              Switch Child:
            </span>
            {authorizedChildren.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setSelectedChild(c);
                  setSelectedDayDetail(null);
                }}
                className={`btn ${selectedChild.id === c.id ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <GraduationCap size={14} /> {c.childName} ({c.gradeBand})
              </button>
            ))}
          </div>
        ) : (
          // Single child parent view badge
          <div className="glass-card" style={{ padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <GraduationCap size={20} color="var(--color-primary)" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f1f5f9' }}>{selectedChild.childName}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Class {selectedChild.gradeBand} • Roll: {selectedChild.rollNo}</div>
            </div>
          </div>
        )}
      </div>

      {/* Child Summary KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Attendance Standing</span>
            <CheckCircle2 size={20} color={selectedChild.attendancePercentage >= 75 ? 'var(--color-success)' : '#f87171'} />
          </div>
          <h2 style={{ fontSize: '1.85rem', color: selectedChild.attendancePercentage >= 75 ? '#10b981' : '#ef4444' }}>
            {selectedChild.attendancePercentage}%
          </h2>
          <span className={`badge ${selectedChild.attendancePercentage >= 75 ? 'badge-success' : 'badge-danger'}`} style={{ marginTop: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            {selectedChild.presentDays} of {selectedChild.totalDays} Days Present
          </span>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Today's Gate Check-In</span>
            <Fingerprint size={20} color="var(--color-primary)" />
          </div>
          <h2 style={{ fontSize: '1.85rem', color: '#60a5fa' }}>08:14 AM</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            Main Gate Biometric Terminal (Verified)
          </span>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Statutory Exam Eligibility</span>
            <Award size={20} color="#38bdf8" />
          </div>
          <h2 style={{ fontSize: '1.85rem', color: selectedChild.attendancePercentage >= 75 ? '#38bdf8' : '#ef4444' }}>
            {selectedChild.attendancePercentage >= 75 ? 'ELIGIBLE' : 'SHORTAGE'}
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            {selectedChild.attendancePercentage >= 75 ? 'Meets CBSE 75% Rule' : 'Requires Medical Justification'}
          </span>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Class Teacher Contact</span>
            <Mail size={20} color="var(--color-primary)" />
          </div>
          <h3 style={{ fontSize: '1.1rem', marginTop: '0.2rem' }}>{selectedChild.classTeacher}</h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            {selectedChild.classTeacherEmail}
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        borderBottom: 'var(--glass-border)',
        paddingBottom: '0.75rem',
        marginBottom: '1.75rem',
        overflowX: 'auto'
      }}>
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.65rem 1.15rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.9rem',
                fontWeight: 600,
                border: isActive ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                background: isActive ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(79, 70, 229, 0.15) 100%)' : 'transparent',
                color: isActive ? '#ffffff' : 'var(--color-text-muted)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                whiteSpace: 'nowrap'
              }}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab: All Parents Directory & Login IDs (Admin / Principal Only) */}
      {isAdminOrPrincipal && activeTab === 'directory' && (
        <div className="glass-card animate-fade-in" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={22} color="var(--color-primary)" />
                Complete Parents Directory & Login IDs (Classes 1 to 10)
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                Showing all 100 enrolled parent accounts across Classes 1-A to 10-A (Administrative Oversight)
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Search student, parent, email..."
                  value={searchDirectory}
                  onChange={e => setSearchDirectory(e.target.value)}
                  style={{ paddingLeft: '32px', maxWidth: '240px', fontSize: '0.85rem' }}
                />
              </div>

              <select
                className="form-select"
                value={classFilter}
                onChange={e => setClassFilter(e.target.value)}
                style={{ fontSize: '0.85rem', maxWidth: '140px' }}
              >
                <option value="ALL">All Classes</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(g => (
                  <option key={g} value={`${g}-A`}>Class {g}-A</option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Student Name & Roll No</th>
                  <th>Class</th>
                  <th>Parent Name</th>
                  <th>Parent Login Email</th>
                  <th>Registered Mobile</th>
                  <th>Attendance %</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredParents.map((p) => {
                  const isSelected = selectedChild.id === p.id;
                  const isShort = p.attendancePercentage < 75.0;

                  return (
                    <tr key={p.id} style={{ background: isSelected ? 'rgba(99, 102, 241, 0.1)' : 'transparent' }}>
                      <td>
                        <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{p.childName}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Roll: {p.rollNo}</div>
                      </td>
                      <td>
                        <span className="badge badge-primary">{p.gradeBand}</span>
                      </td>
                      <td style={{ fontWeight: 500, color: '#e0e7ff' }}>
                        {p.parentName}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#60a5fa' }}>
                          <Mail size={13} />
                          <code>{p.parentEmail}</code>
                        </div>
                      </td>
                      <td style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <PhoneCall size={12} /> {p.parentPhone}
                        </div>
                      </td>
                      <td>
                        <span style={{ fontWeight: 700, color: isShort ? '#ef4444' : '#10b981' }}>
                          {p.attendancePercentage}%
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => {
                            setSelectedChild(p);
                            setActiveTab('attendance');
                          }}
                          className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          <UserCheck size={13} /> View Portal
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Attendance Calendar */}
      {activeTab === 'attendance' && (
        <div className="glass-card animate-fade-in" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={22} color="var(--color-primary)" />
                Monthly Attendance Calendar ({selectedChild.childName} — Class {selectedChild.gradeBand})
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                Click on any calendar day to inspect real-time biometric timestamp and verification details
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.04)', padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-md)', border: 'var(--glass-border)' }}>
                <button
                  onClick={() => setCurrentMonth('2026-08')}
                  className={`btn ${currentMonth === '2026-08' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                >
                  August 2026
                </button>
                <button
                  onClick={() => setCurrentMonth('2026-09')}
                  className={`btn ${currentMonth === '2026-09' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                >
                  September 2026
                </button>
              </div>
            </div>
          </div>

          {/* Color Legend */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '1.5rem', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#6ee7b7' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }}></span> Present (Biometric Check-in)
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#fca5a5' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></span> Absent (SMS Triggered)
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#fde047' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></span> Excused (Medical/On-Duty)
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#93c5fd' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#3b82f6' }}></span> School Holiday / Weekend
            </span>
          </div>

          {/* Calendar Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--color-text-dim)', padding: '0.5rem' }}>
                {d}
              </div>
            ))}

            {calendarDays.map((cell, idx) => {
              if (cell.isPadding) {
                return <div key={`pad-${idx}`} style={{ minHeight: '65px' }}></div>;
              }

              const isPresent = cell.status === 'PRESENT';
              const isAbsent = cell.status === 'ABSENT';
              const isExcused = cell.status === 'EXCUSED';
              const isHoliday = cell.status === 'HOLIDAY' || cell.status === 'WEEKEND';

              let bgColor = 'rgba(255, 255, 255, 0.03)';
              let borderColor = 'var(--glass-border)';
              let textColor = '#f1f5f9';

              if (isPresent) {
                bgColor = 'rgba(16, 185, 129, 0.12)';
                borderColor = 'rgba(16, 185, 129, 0.35)';
                textColor = '#6ee7b7';
              } else if (isAbsent) {
                bgColor = 'rgba(239, 68, 68, 0.15)';
                borderColor = 'rgba(239, 68, 68, 0.4)';
                textColor = '#fca5a5';
              } else if (isExcused) {
                bgColor = 'rgba(234, 179, 8, 0.15)';
                borderColor = 'rgba(234, 179, 8, 0.4)';
                textColor = '#fde047';
              } else if (isHoliday) {
                bgColor = 'rgba(59, 130, 246, 0.08)';
                borderColor = 'rgba(59, 130, 246, 0.2)';
                textColor = 'var(--color-text-muted)';
              }

              return (
                <div
                  key={cell.dateStr}
                  onClick={() => setSelectedDayDetail(cell)}
                  style={{
                    minHeight: '65px',
                    padding: '0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    background: bgColor,
                    border: `1px solid ${borderColor}`,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', color: textColor }}>
                    {cell.dayNumber}
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: textColor, textTransform: 'uppercase' }}>
                    {cell.status}
                  </span>
                </div>
              );
            })}
          </div>

          {selectedDayDetail && (
            <div style={{
              marginTop: '1.5rem',
              padding: '1.25rem 1.5rem',
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <h4 style={{ margin: 0, fontSize: '1rem', color: '#e0e7ff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CalendarDays size={18} color="var(--color-primary)" />
                  Day Attendance Details: {selectedDayDetail.dateStr}
                </h4>
                <p style={{ margin: '0.25rem 0 0 0', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                  Status: <strong>{selectedDayDetail.status}</strong> | Biometric Check-In: <strong>{selectedDayDetail.tapTime}</strong> | Notes: {selectedDayDetail.reason}
                </p>
              </div>
              <button onClick={() => setSelectedDayDetail(null)} className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
                <X size={14} /> Close Note
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab: Announcements */}
      {activeTab === 'announcements' && (
        <div className="glass-card animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={22} color="var(--color-primary)" /> Official School Notices & Parent Circulars
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {INITIAL_ANNOUNCEMENTS.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: '1.25rem 1.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: item.urgent ? 'rgba(239, 68, 68, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                  border: item.urgent ? '1px solid rgba(239, 68, 68, 0.3)' : 'var(--glass-border)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.05rem', color: item.urgent ? '#fca5a5' : '#f1f5f9', margin: 0 }}>
                    {item.title}
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>{item.category}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{item.date}</span>
                  </div>
                </div>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: PTM Scheduler */}
      {activeTab === 'ptm' && (
        <div className="glass-card animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HeartHandshake size={22} color="var(--color-primary)" /> Parent-Teacher Meeting (PTM) Scheduler
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Book a dedicated consultation session with <strong>{selectedChild.classTeacher}</strong> for <strong>{selectedChild.childName}</strong> (Class {selectedChild.gradeBand})
          </p>

          {ptmBookSuccess && (
            <div style={{
              padding: '1rem 1.25rem',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              borderRadius: 'var(--radius-md)',
              color: '#6ee7b7',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Check size={18} /> {ptmBookSuccess}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <form onSubmit={handleBookPtm} style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: 'var(--glass-border)' }}>
              <h4 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: '#e0e7ff' }}>Reserve New PTM Slot</h4>

              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label" style={{ fontSize: '0.85rem' }}>Select Meeting Date</label>
                <select className="form-select" value={selectedPtmDate} onChange={e => setSelectedPtmDate(e.target.value)}>
                  <option value="2026-09-12">Saturday, 12th September 2026 (Midterm PTM)</option>
                  <option value="2026-09-19">Saturday, 19th September 2026 (Follow-up Session)</option>
                </select>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label" style={{ fontSize: '0.85rem' }}>Available 15-Minute Consultation Slots</label>
                <select className="form-select" value={selectedTimeSlot} onChange={e => setSelectedTimeSlot(e.target.value)}>
                  <option value="09:00 AM - 09:15 AM">09:00 AM - 09:15 AM</option>
                  <option value="09:30 AM - 09:45 AM">09:30 AM - 09:45 AM</option>
                  <option value="10:00 AM - 10:15 AM">10:00 AM - 10:15 AM</option>
                  <option value="10:30 AM - 10:45 AM">10:30 AM - 10:45 AM</option>
                  <option value="11:00 AM - 11:15 AM">11:00 AM - 11:15 AM</option>
                  <option value="02:00 PM - 02:15 PM">02:00 PM - 02:15 PM</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" style={{ fontSize: '0.85rem' }}>Preferred Meeting Mode</label>
                <select className="form-select" value={selectedMeetingMode} onChange={e => setSelectedMeetingMode(e.target.value)}>
                  <option value="In-Person (Room 101)">In-Person (School Classroom Room 101)</option>
                  <option value="Virtual (Google Meet Video Link)">Virtual (Google Meet Video Link)</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <CheckCircle2 size={16} /> Confirm PTM Appointment
              </button>
            </form>

            <div>
              <h4 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: '#e0e7ff' }}>Your Confirmed PTM Appointments</h4>
              {ptmBookings.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)' }}>No PTM appointments booked yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {ptmBookings.map((b) => (
                    <div key={b.id} style={{ padding: '1rem 1.25rem', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: 'var(--radius-md)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <strong style={{ color: '#6ee7b7' }}>{b.childName}</strong>
                        <span className="badge badge-success" style={{ fontSize: '0.72rem' }}>{b.status}</span>
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#e0e7ff' }}>Teacher: {b.teacherName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                        📅 {b.date} at {b.timeSlot} | 📍 {b.mode}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Messages */}
      {activeTab === 'messages' && (
        <div className="glass-card animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MessageSquare size={22} color="var(--color-primary)" /> Message Class Teacher (Parent Inquiries)
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Direct communication channel with <strong>{selectedChild.classTeacher}</strong> with committed 48-hour response SLA.
          </p>

          {msgSendSuccess && (
            <div style={{
              padding: '1rem 1.25rem',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              borderRadius: 'var(--radius-md)',
              color: '#6ee7b7',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Check size={18} /> Inquiry dispatched to Class Teacher! You will receive a response within 48 hours.
            </div>
          )}

          <form onSubmit={handleSendMessage} style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: 'var(--glass-border)', marginBottom: '2rem' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: '#e0e7ff' }}>Submit New Inquiry regarding {selectedChild.childName}</h4>

            <div style={{ marginBottom: '1rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Inquiry Subject (e.g. Leave Intimation, Academic Clarification, Homework Doubt)..."
                value={newMsgSubject}
                onChange={e => setNewMsgSubject(e.target.value)}
                required
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <textarea
                className="form-input"
                rows="3"
                placeholder="Type your message to the Class Teacher..."
                value={newMsgText}
                onChange={e => setNewMsgText(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Send size={16} /> Send Inquiry to Teacher
            </button>
          </form>

          <h4 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: '#e0e7ff' }}>Inquiry History & Teacher Replies</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((m) => (
              <div key={m.id} style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: 'var(--glass-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h5 style={{ margin: 0, fontSize: '0.95rem', color: '#a5b4fc' }}>{m.subject} ({m.childName})</h5>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{m.timestamp}</span>
                </div>
                <p style={{ margin: '0 0 0.75rem 0', color: '#f1f5f9', fontSize: '0.9rem' }}>
                  <strong>Parent:</strong> {m.text}
                </p>

                {m.reply ? (
                  <div style={{ padding: '0.75rem 1rem', background: 'rgba(16, 185, 129, 0.08)', borderLeft: '3px solid #10b981', borderRadius: '4px' }}>
                    <div style={{ fontSize: '0.78rem', color: '#6ee7b7', fontWeight: 600, marginBottom: '0.2rem' }}>
                      Teacher Response ({m.replyTimestamp}):
                    </div>
                    <p style={{ margin: 0, color: '#e0e7ff', fontSize: '0.875rem' }}>
                      {m.reply}
                    </p>
                  </div>
                ) : (
                  <span className="badge badge-warning" style={{ fontSize: '0.75rem' }}>
                    Pending Teacher Response (Within 48 hrs)
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Report Card */}
      {activeTab === 'reportcard' && (
        <div className="glass-card animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={22} color="var(--color-primary)" /> Term Progress & Official Attendance Certificate
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Official academic standing, statutory attendance compliance report, and term progress card for <strong>{selectedChild.childName}</strong>
          </p>

          <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: 'var(--glass-border)', maxWidth: '700px' }}>
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img src="/school_logo.jpg" alt="School Emblem Logo" style={{ height: '52px', width: 'auto', borderRadius: '8px', objectFit: 'contain', border: '1px solid rgba(255,255,255,0.2)' }} />
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#ffffff' }}>SMART SCHOOL INTERNATIONAL ACADEMY</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Affiliated to CBSE • UDISE 9982 • Official Term Certificate</span>
                </div>
              </div>
              <Award size={32} color="var(--color-primary)" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              <div><strong>Student Name:</strong> {selectedChild.childName}</div>
              <div><strong>Roll Number:</strong> {selectedChild.rollNo}</div>
              <div><strong>Class & Section:</strong> {selectedChild.gradeBand}</div>
              <div><strong>Class Teacher:</strong> {selectedChild.classTeacher}</div>
              <div><strong>Parent / Guardian:</strong> {selectedChild.parentName}</div>
              <div><strong>Registered Phone:</strong> {selectedChild.parentPhone}</div>
              <div><strong>Total Working Days:</strong> {selectedChild.totalDays} Days</div>
              <div><strong>Days Present:</strong> {selectedChild.presentDays} Days</div>
              <div><strong>Attendance Percentage:</strong> <span style={{ color: selectedChild.attendancePercentage >= 75 ? '#10b981' : '#ef4444', fontWeight: 700 }}>{selectedChild.attendancePercentage}%</span></div>
              <div><strong>Statutory Standing:</strong> <span style={{ color: selectedChild.attendancePercentage >= 75 ? '#38bdf8' : '#ef4444', fontWeight: 700 }}>{selectedChild.attendancePercentage >= 75 ? 'ELIGIBLE FOR EXAMINATION' : 'CRITICAL SHORTAGE'}</span></div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button 
                onClick={() => window.print()}
                className="btn btn-primary" 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Download size={16} /> Download Official PDF Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParentPortal;
