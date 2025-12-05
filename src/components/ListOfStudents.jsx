
const students = [
  { name: "Amit Sharma", rollNo: 101, address: "12 MG Road, Delhi" },
  { name: "Riya Verma", rollNo: 102, address: "88 Park Street, Kolkata" },
  { name: "Riya Verma", rollNo: 102, address: "88 Park Street, Kolkata" },
  { name: "Rohit Kumar", rollNo: 103, address: "45 JP Nagar, Bengaluru" },
  { name: "Priya Singh", rollNo: 104, address: "21 Civil Lines, Kanpur" },
  { name: "Arjun Mehta", rollNo: 105, address: "9 Churchgate, Mumbai" },
  
  { name: "Vikas Yadav", rollNo: 106, address: "77 Aashiyana, Lucknow" },
  { name: "Neha Gupta", rollNo: 107, address: "34 Banjara Hills, Hyderabad" },
  { name: "Karan Patel", rollNo: 108, address: "19 SG Highway, Ahmedabad" },
  { name: "Sneha Nair", rollNo: 109, address: "60 Marine Drive, Kochi" },
  { name: "Yash Malhotra", rollNo: 110, address: "11 Connaught Place, Delhi" },

  { name: "Simran Kaur", rollNo: 111, address: "5 Sector 17, Chandigarh" },
  { name: "Aniket Joshi", rollNo: 112, address: "72 FC Road, Pune" },
  { name: "Harsh Jain", rollNo: 113, address: "40 MI Road, Jaipur" },
  { name: "Tanya Kapoor", rollNo: 114, address: "23 Model Town, Ludhiana" },
  { name: "Lakshay Arora", rollNo: 115, address: "56 Rajpur Road, Dehradun" },

  { name: "Ananya Rao", rollNo: 116, address: "78 Begumpet, Hyderabad" },
  { name: "Sahil Khan", rollNo: 117, address: "89 Camp Road, Chennai" },
  { name: "Megha Shah", rollNo: 118, address: "13 Law Garden, Ahmedabad" },
  { name: "Devansh Mittal", rollNo: 119, address: "44 Kankarbagh, Patna" },
  { name: "Pooja Mishra", rollNo: 120, address: "101 Aliganj, Lucknow" },

  { name: "Abhishek Das", rollNo: 121, address: "67 Salt Lake, Kolkata" },
  { name: "Ishita Roy", rollNo: 122, address: "81 Ballygunge, Kolkata" },
  { name: "Manish Reddy", rollNo: 123, address: "22 Hitech City, Hyderabad" },
  { name: "Ritika Jain", rollNo: 124, address: "39 Raja Park, Jaipur" },
  { name: "Kabir Khanna", rollNo: 125, address: "90 Golf Course Road, Gurgaon" },

  { name: "Shivangi Pandey", rollNo: 126, address: "17 Hazratganj, Lucknow" },
  { name: "Nikhil Bhat", rollNo: 127, address: "55 Indiranagar, Bengaluru" },
  { name: "Krishna Menon", rollNo: 128, address: "70 Vellayambalam, Thiruvananthapuram" },
  { name: "Harini Iyengar", rollNo: 129, address: "41 T Nagar, Chennai" },
  { name: "Siddharth Pillai", rollNo: 130, address: "29 Koregaon Park, Pune" },

  { name: "Aayushi Vyas", rollNo: 131, address: "102 Nehru Nagar, Bhilai" },
  { name: "Parth Gohil", rollNo: 132, address: "61 Old Padra Road, Vadodara" },
  { name: "Mahima Chauhan", rollNo: 133, address: "50 Ratanada, Jodhpur" },
  { name: "Rohan Sethi", rollNo: 134, address: "16 Shastri Nagar, Meerut" },
  { name: "Chirag Bansal", rollNo: 135, address: "88 DLF Phase 2, Gurgaon" },

  { name: "Diya Kapoor", rollNo: 136, address: "32 Saket, Delhi" },
  { name: "Ayush Srivastav", rollNo: 137, address: "26 Gomti Nagar, Lucknow" },
  { name: "Zoya Ahmed", rollNo: 138, address: "91 Charminar, Hyderabad" },
  { name: "Kartik Saxena", rollNo: 139, address: "57 Patel Nagar, Delhi" },
  { name: "Rupal Thakur", rollNo: 140, address: "82 VIP Road, Bhopal" },

  { name: "Garima Jain", rollNo: 141, address: "36 Malviya Nagar, Jaipur" },
  { name: "Aryan Goel", rollNo: 142, address: "47 Sector 14, Gurugram" },
  { name: "Payal Chatterjee", rollNo: 143, address: "59 Barabazar, Kolkata" },
  { name: "Samarjit Singh", rollNo: 144, address: "11 Ranjit Avenue, Amritsar" },
  { name: "Vedant Kulkarni", rollNo: 145, address: "64 Karve Nagar, Pune" },

  { name: "Shreya Mohanty", rollNo: 146, address: "28 Saheed Nagar, Bhubaneswar" },
  { name: "Rudra Mishra", rollNo: 147, address: "73 Keshavpuram, Kanpur" },
  { name: "Tushar Chauhan", rollNo: 148, address: "84 Sadar Bazaar, Agra" },
  { name: "Naina Joshi", rollNo: 149, address: "52 Vesu, Surat" },
  { name: "Vivaan Kapoor", rollNo: 150, address: "66 BTM Layout, Bengaluru" }
];


function ListOfStudents () {

    return (
        <div>
            List of Students
            <ul>
                {students.map((student, index) => (
                    <li key={index}>
                        <div>
                            <h1>Name: {student.name}</h1>
                            <p>Roll no: {student.rollNo}</p>
                            <p>Address: {student.address}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ListOfStudents;