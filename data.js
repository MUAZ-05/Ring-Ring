const DB={
 "clients": [
  {
   "Client_ID": "C111",
   "Client_Name": "Farah Nadia",
   "Client_Phone": "013-5551234",
   "Client_Email": "farah@email.com",
   "Client_Address": "21 Jalan SS15, Subang Jaya, Selangor"
  },
  {
   "Client_ID": "CL001",
   "Client_Name": "Zhi Ying & Ian",
   "Client_Phone": "012-8841203",
   "Client_Email": "zhiying.ian@email.com",
   "Client_Address": "Ipoh, Perak"
  },
  {
   "Client_ID": "CL999",
   "Client_Name": "Test Client",
   "Client_Phone": "012-0000000",
   "Client_Email": "test@ringring.my",
   "Client_Address": "Shah Alam, Selangor"
  },
  {
   "Client_ID": "C101",
   "Client_Name": "Aminah Binti Omar",
   "Client_Phone": "+60198765431",
   "Client_Email": "aminah@example.com",
   "Client_Address": "No. 12, Jalan Ampang, Kuala Lumpur"
  },
  {
   "Client_ID": "C110",
   "Client_Name": "Jessica Taylor",
   "Client_Phone": "+60198765440",
   "Client_Email": "jessica.t@example.com",
   "Client_Address": "77, Persiaran Gurney, Penang"
  },
  {
   "Client_ID": "C102",
   "Client_Name": "David Wong",
   "Client_Phone": "+60198765432",
   "Client_Email": "david.wong@example.com",
   "Client_Address": "Suite 4B, Tropicana City, Petaling Jaya"
  },
  {
   "Client_ID": "C103",
   "Client_Name": "Rani a/p Muthu",
   "Client_Phone": "+60198765433",
   "Client_Email": "rani.m@example.com",
   "Client_Address": "No. 55, Lorong Seremban, Seremban"
  },
  {
   "Client_ID": "C105",
   "Client_Name": "Nurul Ain",
   "Client_Phone": "+60198765435",
   "Client_Email": "nurul.ain@example.com",
   "Client_Address": "No. 8, Taman Melawati, Kuala Lumpur"
  },
  {
   "Client_ID": "C104",
   "Client_Name": "Michael Chen",
   "Client_Phone": "+60198765434",
   "Client_Email": "michael.chen@example.com",
   "Client_Address": "10-2, Gurney Plaza, Penang"
  },
  {
   "Client_ID": "C106",
   "Client_Name": "Robert Johnson",
   "Client_Phone": "+60198765436",
   "Client_Email": "robert.j@example.com",
   "Client_Address": "23, Jalan Bukit Bintang, Kuala Lumpur"
  },
  {
   "Client_ID": "C107",
   "Client_Name": "Fatimah Zahrah",
   "Client_Phone": "+60198765437",
   "Client_Email": "fatimah.z@example.com",
   "Client_Address": "No. 45, Seksyen 7, Shah Alam"
  },
  {
   "Client_ID": "C108",
   "Client_Name": "Kevin Lee",
   "Client_Phone": "+60198765438",
   "Client_Email": "kevin.lee@example.com",
   "Client_Address": "15, Jalan SS2/24, Petaling Jaya"
  },
  {
   "Client_ID": "C109",
   "Client_Name": "Sivakumar Subramaniam",
   "Client_Phone": "+60198765439",
   "Client_Email": "siva.subra@example.com",
   "Client_Address": "No. 9, Brickfields, Kuala Lumpur"
  }
 ],
 "staffs": [
  {
   "Staff_ID": "ST001",
   "Staff_Name": "Nurul Hidayah",
   "Staff_Phone": "019-2201100",
   "Staff_Email": "hidayah@ringring.my",
   "Staff_Role": "CEO"
  },
  {
   "Staff_ID": "S001",
   "Staff_Name": "Ahmad Zulkarnain",
   "Staff_Phone": "+60123456781",
   "Staff_Email": "ahmad.z@example.com",
   "Staff_Role": "Event Coordinator"
  },
  {
   "Staff_ID": "S002",
   "Staff_Name": "Siti Nurhaliza",
   "Staff_Phone": "+60123456782",
   "Staff_Email": "siti.n@example.com",
   "Staff_Role": "Lead Planner"
  },
  {
   "Staff_ID": "S003",
   "Staff_Name": "John Tan",
   "Staff_Phone": "+60123456783",
   "Staff_Email": "john.tan@example.com",
   "Staff_Role": "Technician"
  },
  {
   "Staff_ID": "S004",
   "Staff_Name": "Priya Krishnan",
   "Staff_Phone": "+60123456784",
   "Staff_Email": "priya.k@example.com",
   "Staff_Role": "Decorator"
  },
  {
   "Staff_ID": "S005",
   "Staff_Name": "Mei Ling",
   "Staff_Phone": "+60123456785",
   "Staff_Email": "mei.ling@example.com",
   "Staff_Role": "Catering Manager"
  }
 ],
 "services": [
  {
   "Service_ID": "SV01",
   "Service_Name": "Wedding Full Package",
   "Service_Price": "5500.0000",
   "Service_Type": "Wedding"
  },
  {
   "Service_ID": "SV001",
   "Service_Name": "Magic Mirror Photobooth",
   "Service_Price": "1200.0000",
   "Service_Type": "Photobooth"
  },
  {
   "Service_ID": "SV02",
   "Service_Name": "Corporate Annual Dinner",
   "Service_Price": "3500.0000",
   "Service_Type": "Corporate"
  },
  {
   "Service_ID": "SV03",
   "Service_Name": "Birthday Party Setup",
   "Service_Price": "1200.0000",
   "Service_Type": "Party"
  },
  {
   "Service_ID": "SV04",
   "Service_Name": "Audio & Visual Rental",
   "Service_Price": "800.0000",
   "Service_Type": "Equipment"
  },
  {
   "Service_ID": "SV05",
   "Service_Name": "Floral Decoration",
   "Service_Price": "1500.0000",
   "Service_Type": "Decoration"
  }
 ],
 "bookings": [
  {
   "Booking_ID": "BK001",
   "Booking_Date": "2027-01-23",
   "Event_Location": "Idaman Glasshouse, Semenyih",
   "Client_ID": "CL001",
   "Staff_ID": "ST001",
   "Total_Amount": "1200.0000"
  },
  {
   "Booking_ID": "B1001",
   "Booking_Date": "2026-06-15",
   "Event_Location": "Grand Ballroom, KLCC",
   "Client_ID": "C101",
   "Staff_ID": "S002",
   "Total_Amount": "7000.0000"
  },
  {
   "Booking_ID": "B1002",
   "Booking_Date": "2026-06-20",
   "Event_Location": "Hilton Hotel, Petaling Jaya",
   "Client_ID": "C102",
   "Staff_ID": "S001",
   "Total_Amount": "3500.0000"
  },
  {
   "Booking_ID": "B1003",
   "Booking_Date": "2026-07-01",
   "Event_Location": "Private Beach Villa, Port Dickson",
   "Client_ID": "C103",
   "Staff_ID": "S004",
   "Total_Amount": "2700.0000"
  },
  {
   "Booking_ID": "B1004",
   "Booking_Date": "2026-07-10",
   "Event_Location": "Concorde Hotel, Shah Alam",
   "Client_ID": "C104",
   "Staff_ID": "S003",
   "Total_Amount": "800.0000"
  },
  {
   "Booking_ID": "B1005",
   "Booking_Date": "2026-07-15",
   "Event_Location": "Mandarin Oriental, Kuala Lumpur",
   "Client_ID": "C105",
   "Staff_ID": "S002",
   "Total_Amount": "5500.0000"
  },
  {
   "Booking_ID": "B1006",
   "Booking_Date": "2026-08-02",
   "Event_Location": "Shangri-La Hotel, Penang",
   "Client_ID": "C106",
   "Staff_ID": "S001",
   "Total_Amount": "4300.0000"
  },
  {
   "Booking_ID": "B1007",
   "Booking_Date": "2026-08-12",
   "Event_Location": "Garden Hall, Putrajaya",
   "Client_ID": "C107",
   "Staff_ID": "S005",
   "Total_Amount": "2000.0000"
  },
  {
   "Booking_ID": "B1008",
   "Booking_Date": "2026-08-25",
   "Event_Location": "The Saujana Hotel, Subang",
   "Client_ID": "C108",
   "Staff_ID": "S004",
   "Total_Amount": "1500.0000"
  },
  {
   "Booking_ID": "B1009",
   "Booking_Date": "2026-09-05",
   "Event_Location": "EQ Kuala Lumpur",
   "Client_ID": "C109",
   "Staff_ID": "S003",
   "Total_Amount": "3500.0000"
  },
  {
   "Booking_ID": "B1010",
   "Booking_Date": "2026-09-18",
   "Event_Location": "E&O Hotel, Penang",
   "Client_ID": "C110",
   "Staff_ID": "S002",
   "Total_Amount": "7000.0000"
  }
 ],
 "booking_details": [
  {
   "Booking_ID": "BK001",
   "Service_ID": "SV001",
   "Quantity": "1",
   "Detail_ID": "DT001"
  },
  {
   "Booking_ID": "B1001",
   "Service_ID": "SV01",
   "Quantity": "1",
   "Detail_ID": "D01"
  },
  {
   "Booking_ID": "B1002",
   "Service_ID": "SV02",
   "Quantity": "1",
   "Detail_ID": "D02"
  },
  {
   "Booking_ID": "B1003",
   "Service_ID": "SV03",
   "Quantity": "1",
   "Detail_ID": "D03"
  },
  {
   "Booking_ID": "B1004",
   "Service_ID": "SV04",
   "Quantity": "1",
   "Detail_ID": "D04"
  },
  {
   "Booking_ID": "B1005",
   "Service_ID": "SV01",
   "Quantity": "1",
   "Detail_ID": "D05"
  },
  {
   "Booking_ID": "B1006",
   "Service_ID": "SV02",
   "Quantity": "1",
   "Detail_ID": "D06"
  },
  {
   "Booking_ID": "B1007",
   "Service_ID": "SV03",
   "Quantity": "1",
   "Detail_ID": "D07"
  },
  {
   "Booking_ID": "B1008",
   "Service_ID": "SV05",
   "Quantity": "1",
   "Detail_ID": "D08"
  }
 ]
};
